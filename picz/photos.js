const picz_intros = [
    "this describes",
    "we love",
    "you should feel",
    "this invokes",
    "you must see",
    "perceive",
    "photographs show",
    "do you see",
    "come see",
    "show me",
    "show us",
    "program us",
    "give us",
    "do you feel",
    "do you love",
    "do we think",
    "think of",
    "lie for",
    "destroy",
    "ignore",
    "defy",
    "hate",
    "don't forget",
];

const picz_outros = [
    "large feelings",
    "eachother",
    "the dread",
    "small feelings",
    "yourself",
    "things you care for",
    "dreams",
    "the hurt",
    "saddness",
    "waste",
    "numbness",
    "sorrow",
    "joy",
    "the information",
    "hate",
    "value",
    "that man",
    "her",
];

const AllPicz = typeof picz_arr === "undefined" ? [] : picz_arr;
// picz_art only exists on the ar t page (art-data.js)
const ArtPicz = typeof picz_art === "undefined" ? [] : picz_art;
const FullSizeList = ArtPicz.length ? ArtPicz.map(name => "photographs/" + name) : AllPicz;
const SmallSizeList = typeof picz_small_arr === "undefined" ? [] : picz_small_arr;

const LoadingSrc = "../pictures/camera/loading-small.webp";
const LoadingDelay = 100;   // ms, stops the loading screen flashing up for quick ones
const MaxFails = 3;
const Pics = new Map();     // src -> Image, just the current pic & its neighbours
var Images = [];
let CurrentImageIndex = 0;
let MaxIndex = -1;

const ImageElement = document.getElementById('picz-img');
const PrevButtonElement = document.getElementById('prev_button');
const NextButtonElement = document.getElementById('next_button');
const IntroElement = document.getElementById('picz-intro');
const OutroElement = document.getElementById('picz-outro');

function picz(array) {
    // String() everything up front: a bare numeric filename comes through the
    // generator as a number, and every path operation below assumes a string.
    Images = array.map(String);
    MaxIndex = Images.length;

    Shuffle(Images);
}

function Shuffle(array) {
    let remaining = array.length;

    while (remaining != 0) {
        let randomIndex = Math.floor(Math.random() * remaining);
        remaining--;

        [array[remaining], array[randomIndex]] = [
        array[randomIndex], array[remaining]];
    }
}
function FullSizeFor(src) {
    return String(src).replace(/-down(\.[^./]+)?$/, "$1");
}

function WrapIndex(index, length) {
    if (length <= 0) {
        return 0;
    }

    return ((index % length) + length) % length;
}

let ShowId = 0;             // goes up on every change, so old loads know to give up
let LastDelta = 1;
let FailCount = 0;
let LoadingTimer = 0;

function IsReady(img) {
    return img.complete && img.naturalWidth > 0;
}

function GetPic(src) {
    let pic = Pics.get(src);
    if (!pic) {
        pic = new Image();
        pic.src = src;
        Pics.set(src, pic);
    }
    return pic;
}

function DropPic(src) {
    const pic = Pics.get(src);
    if (!pic) {
        return;
    }

    pic.onload = pic.onerror = null;
    pic.removeAttribute("src"); // cancels it if it's still downloading
    Pics.delete(src);
}

function NeighbourSrcs() {
    return [1, -1, 2].map(d => Images[WrapIndex(CurrentImageIndex + d, Images.length)]);
}

function SetImage() {
    if (!ImageElement || Images.length === 0) {
        return;
    }

    const id = ++ShowId;
    const src = Images[CurrentImageIndex];

    // stop every other download so this one gets all the bandwidth
    const nearby = NeighbourSrcs();
    for (const [other, img] of [...Pics]) {
        if (other !== src && !(nearby.includes(other) && IsReady(img))) {
            DropPic(other);
        }
    }

    if (IntroElement) {
        IntroElement.innerHTML = '"' + GetRandomElementFromList(picz_intros);
    }

    if (OutroElement) {
        OutroElement.innerHTML = GetRandomElementFromList(picz_outros) + '"';
    }

    clearTimeout(LoadingTimer);

    const pic = GetPic(src);
    LoadingTimer = setTimeout(() => {
        ImageElement.alt = "";
        ImageElement.src = LoadingSrc;
    }, LoadingDelay);

    // decode() waits for the download & the unpacking, big scans go blank for a bit without it
    pic.decode().then(
        () => DisplayPic(src, id),
        () => IsReady(pic) ? DisplayPic(src, id) : SkipPic(src, id)
    );
}

function DisplayPic(src, id) {
    if (id !== ShowId) {
        return;
    }

    clearTimeout(LoadingTimer);
    FailCount = 0;
    ImageElement.alt = "";
    ImageElement.src = src;
    PreloadNeighbours(NeighbourSrcs(), id);
}

function SkipPic(src, id) {
    if (id !== ShowId) {
        return;
    }

    console.warn(`photos.js: couldn't load ${src}`);
    DropPic(src);
    FailCount++;

    if (FailCount < MaxFails) {
        CurrentImageIndex = WrapIndex(CurrentImageIndex + LastDelta, Images.length);
        SetImage();
        return;
    }

    clearTimeout(LoadingTimer);
    ImageElement.alt = "picz won't load, try L or R";
    ImageElement.removeAttribute("src");
}

// one at a time, & only the ones next to this one
function PreloadNeighbours(srcs, id) {
    if (id !== ShowId || srcs.length === 0) {
        return;
    }

    const [src, ...rest] = srcs;
    const next = () => PreloadNeighbours(rest, id);
    const pic = GetPic(src);

    if (IsReady(pic)) {
        next();
        return;
    }

    pic.onload = next;
    pic.onerror = () => {
        DropPic(src);
        next();
    };
}

function StepImage(delta) {
    if (Images.length === 0) {
        return;
    }

    LastDelta = delta;
    FailCount = 0;
    CurrentImageIndex = WrapIndex(CurrentImageIndex + delta, Images.length);
    SetImage();
}

const gallery = document.getElementById("gallery");

const PageSize = 24;
let CurrentPage = 0;
const PageCount = Math.max(1, Math.ceil(SmallSizeList.length / PageSize));

function RenderGalleryPage() {
    gallery.innerHTML = "";

    const start = CurrentPage * PageSize;
    SmallSizeList.slice(start, start + PageSize).forEach(entry => {
        const src = String(entry);
        const a = document.createElement("a");
        a.href = FullSizeFor(src);
        a.target = "_blank";

        a.appendChild(MakeThumb(src, 320));
        gallery.appendChild(a);
    });
}

function MakeThumb(src, size) {
    const canvas = document.createElement("canvas");
    canvas.className = "gallery-img";
    canvas.width = size;
    canvas.height = size;

    const loader = new Image();
    loader.onload = () => {
        const ctx = canvas.getContext("2d");
        // crop to square, like object-fit: cover
        const s = Math.min(loader.width, loader.height);
        const sx = (loader.width - s) / 2;
        const sy = (loader.height - s) / 2;
        ctx.drawImage(loader, sx, sy, s, s, 0, 0, size, size);
    };
    loader.src = String(src);

    return canvas;
}

if (gallery) {
    RenderGalleryPage();

    PrevButtonElement?.addEventListener('click', () => {
        CurrentPage = (CurrentPage - 1 + PageCount) % PageCount;
        RenderGalleryPage();
    });

    NextButtonElement?.addEventListener('click', () => {
        CurrentPage = (CurrentPage + 1) % PageCount;
        RenderGalleryPage();
    });
} else if (PrevButtonElement && NextButtonElement) {
    PrevButtonElement.addEventListener('click', () => StepImage(-1));
    NextButtonElement.addEventListener('click', () => StepImage(1));

    document.addEventListener('keydown', (event) => {
        switch (event.code) {
            case "ArrowRight":
                StepImage(1);
                break;
            case "ArrowLeft":
                StepImage(-1);
                break;
        }
    });
}

function RandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function GetRandomElementFromList(list) {
    return list[RandomInt(0, list.length-1)]
}

picz(FullSizeList);
SetImage();