(() => {
  "use strict";
 
  const AUDIO = {
    125: "songs/F4CE-1365.wav",
    43: "songs/F4CE-1362.wav",
    27: "songs/F4CE-1359.wav",
    102: "songs/F4CE-1345.wav",
    135: "songs/F4CE-1371.wav",
    40: "songs/F4CE-40.wav",
    104: "songs/F4CE-104.wav",
  };
 
  const playBtn = document.getElementById("play_button");
  let sound = null;
 
  function setSound(pageNumber) {
    if (!playBtn) return;
    if (sound) sound.pause();
    const src = AUDIO[pageNumber];
    sound = src ? new Audio(src) : null;
    if (sound) sound.preload = "auto";
    playBtn.style.display = sound ? "" : "none";
  }
 
  function playSound() {
    if (!sound) return;
    const src = sound.src;
    sound.currentTime = 0;
    sound.play().catch((err) => console.warn(`poems.js: couldn't play ${src}`, err));
  }
 
  if (playBtn) {
    playBtn.setAttribute("role", "button");
    playBtn.setAttribute("tabindex", "0");
    playBtn.style.cursor = "pointer";
    playBtn.addEventListener("click", playSound);
    playBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        playSound();
      }
    });
  }

  const POEMS = [
    {
      text: `
        in these rooms
        thin ladies &
        thin men within

        their voices choure
        a heart's desire
        her vains won't win
        not where he's been
        & the clock alone
        holds the hand home

        it's slow, take care
        you won't reconise
        once been there
        & the white owl
        bursting at the seems
        screams
      `,
      art: true,
    },
    {
      text: `
        reconise face in the roots
        dim as they grow thin
        uncanny connections rise
        the rest must rape the skies
      `,
    },
    {
      text: `
        in this world unseen
        men occupy
        animals cannot cry
        but fish 2 fry
        push u to try
        thinking, live & let
        woman unclean
        treetrunks decay
        all idols say
        agrippa tomorrow
        apple today

        or : i never belived anyway
      `,
      art: true,
    },
    {
      text: `
        the night-light's on
        but dim, been worked
        by little creatures
        by their little limbs
        
        & just there, on a whim
        some big shoes
        she slides right in

        but these aren't teachers
        they just gargle & spin, like great trunks or something within
        that part of you who thinks it impossible to win
        
        while you know rest
        the illusive sort
        your long game finished
        it's time to court 
      `,
      art: true,
    },
    {
      text: `
        feel iam being watched
        held with invisble unknown chains
        licentiously dangled
        for all my charms

        i wish i were free
        to take you in
        beautiful one
        take us in

        i could do with a watch
        the only one i own
        stripped of old clothes
        gone long alone

        i wish it were me
        to take us in
        beautiful one
        take me in
      `,
      art: true,
    },
    {
      text: `
        alight my flesh
        my foregn twin
        keep me long
        i'll take us in
        drape your white linin
        uncover all shades of blue
        within your shapes & bends
        those things that make u cool
      `,
      art: true,
    },
    {
      text: `
        the bus is late
        it carries a sky, lets out a sigh
        & plods, according to wavering design

        a steigh, you cry
        but i know best, i know time
        she's full of hate & rest
        but not as i lay, he's cupping my breast
        
        we're singing tunes while the loon is falling down his tomb
        i'm climbing high ideals on scalpoul & calpoul
        to reach my directors cut
        
        fuck; the man has changed but the outcomes the same
        lost rage of game
        while we all remain
        
        tangled in web
        on solatude decks
        bare necks
        
        just for kicks; look at his mop, this is my stop
      `,
    },
    {
      text: `
        afar afar, i tell myself
        i don't care where u are
        but i knew
        that i do
        after sending that part
        of me, to you

        & now do all our things
        with whatever little fling
        & it makes me want to bring
        us down.
      `,
    },
    {
      text: `
        the conversation narrows
        our eyes grow dim
        something in me simles
        then goes out again

        i wish to be outside now
        to properly feel the wind
        push my face
        into yours
        as i see him
      `,
      art: true,
    },
    {
      text: `
        starting to feel              
        open your heart              
        i rip it apart                
        becuase the world is real     
        sense it's vains              
        feel your pain                
        try again                     
        your broken brain
                                      
        wait anew                     
        girl again                    
        i love you                    
        my version                      

        an ai chesnut
        hearts that stop
        olt but true
        a blue smile
        a pierced nip
        a vengful slip
        just the tip

        bags of lones
        stutters of tones
        your swagger
        my dagger
        leave me alone
      `,
    },
    {
      text: `
        girl who lives, beond the waves
        to fly how long? who's to say
        i used to know her, down the way
        she's more than meat
        & good to eat
        & slave slaves away
      `,
      art: true,
    },
    {
      text: `
        an inspiration, to us slaves
        a master to us none
        for the master, who guides my way
        exists in everyone
      `,
      art: true,
    },
    {
      text: `
        i ask, my head answers :
        crush this spider? no
        stab my eye? no
        follow the fireworks? no
        drink the puddle? no
        hand in grate? no
        turn around? no
        dick in hole? no
        climb the side? no
        sit on wall? no
        keep going? no
        how 2 live?
      `,
    },
    {
      text: `
        & i love all i taste is you
        around my pours benif the skin
        strangled by limbs
        where do you begin
      `,
      art: true,
    },
    {
      text: `
        the spitgun fires
        the organist's knived
        my kitchens on fire
        let's move outside

        where the air smells of angles
        who like us, disolved away
        fighting that great bus
        we should've shot away
        now no time for that
        orange & gay
        i'll pop it's left wheels
        move; your hand's in the

        roof of my mouth, guiding me
        to the vast unknown, just down the way
      `,
      art: true,
    },
    {
      text: `
        to that greengirl w/ orange hues
        i leave to you, this bittersweet taste
        this darkened flesh, that moves
        creeps toward your tapastry
        with haste

        but i'll never arrive
        big bastard bumbling bass carries
        just further, til we die
      `,
    },
    {
      text: `
        i miss your smell
        described by many
        for it lingers &'s
        in my paws, like honey

        & would you tell
        the next of me
        see in your dress
        under the rocks benith ur feet
        
        i lying in my defeat
        with your smell
        in my self-made cell
        co-authored, by you
      `,
    },
    {
      text: `
        at last the moment's smothered
        the green eyed men, & some frantic others
        clean the attemps that have all been guttered
        with kindness

        but they see hate
        without care
        for they will not be late

        & the frozen mothers, now thoaring out
        
        have lost their touch, so begin to shout
        how they have been without, ages
        
        to count, wine to time
        to grab on the hands
        else we'd stand their idel

        & the brave few, promise they'll wait 4 theirs
        drink too, & end up bare in lares
        with those who stash & scheme
        not for a miricle, but for the want to be clean

        & once ready lost to be seen
        so keep good you've got
        don't stop the clock
        act as if tho forgot
      `,
    },
    {
      text: `
        when i'm cold & feeling snotty
        & the roof's caved in
        killing the queen of scotty
        leave just your shoesouls
        it's starting to send me scatty
        so you send me for a cleanse
        & i end up at some kittys

        & despite the weather
        we ended up feeling better
        & despite some decay
        o.k., this home is thinking 2 stay
      `,
    },
    {
      text: `
        i vomit on a page
        it smells horrible
        but looks good
        4 it's done at once
      `,
    },
    {
      text: `
        the guillotines tank ur vest
        & the arches clean, go form a chrest
        while i'm standing solely
        looking if anyone to love is left
        
        & beside a cluttered crown
        stands a man, they're putting down
        but i've just cheered like the other clowns

        so my lips remain open
        & a nose bellows stout
        from behind the arches, they cut him out
        
        & now he stands
        maracas for hands, by my window

        & i've tried to speak of dreams
        i even changed them, to end the means
        of any lousy git getting to me

        but that's just made us cry
        & i'm going for your lips
        just before i die
        for neither of us know when
        the time may come to go
        so ring any bum
        for that moment of fun

        i'll remember- within those shades of you;
        i call crass,
        you're cute,
        i stand below with my fluet

        but you just turn on the blinds
      `,
    },
    {
      text: `
        buy paint from the shop
        while the streetpath lies with piano ontop
        & you just can't believe the playing's stopped
        piercing the skin all around you

        & the undertaker howled on by
        expecting u to get on your knees & cry
        but it never really took much to die
        after they hooked me

        now the time isn't rushing down
        to catch the jesus without his crown
        & the undertaker's son is starting 2 frown
        he knows he wants her
      `,
      art: true,
    },
    {
      text: `
        it almost feels a kiss, on the neck
        on the back of her beautiful walk
        you scared; after a day, of feeling
        like you will soon- like some harmless pork
        like another flower ripped from his stalk
        
        but it's the most priceless flower, you love her
        she slows you, whilst almost kissing
        & you ring out your swollen throats
        & she tells you hers, while going missing
        
        you're gone too, in another zoo
        under some other singer
        who just falls
        all cock, no balls
      `,
    },
    {
      text: `
        4lone
      `,
      art: true,
    },
    {
      text: `
        she takes to the letters
        like a bull 2 a flame
        & after waking up in sweets
        feels so very lame

        you see for a moment
        the blue curse with west wings
        then run to the home
        to catch up on things
        
        but the things are broken
        & they claw at your arms
        now you see, complacency
        they cut off his lucky charms

        that doesn't matter, glow up another
        she'll often think of you
        & his eyes are bright
        & we'll cancel the night
        i meant to strangle you
      `,
    },
    {
      text: `
        the cold days posed & are promised to last
        many lines touch the sea, but none are cast
        the news; didn't tell yous, & it's better sober to think
        but a few have thrown their animal out on the rink
        & are guiding your hips to dip
        while you hoist your honest ideals
        & begin to sink

        we'll fish the waste up, over, & out
        now, under the guides of dark, surrounded
        by lenses lenses lenses who green 4 light
        & hungry cats, with their tail upright
        & we'll never, ever do anything to change
        all that light that travels around your head

        how strange
      `,
      art: true,
    },
    {
      text: `
        she when nothing come 2 me
        tho ur green metal bride
        opens her caged blured chest
        & a bird flys from inside

        though u think the life's inside
        it flows right thru
        like that caged bride

        & my black light hate
        & shades of blue
        you pull me close
        right in to you
      `,
      art: true,
    },
    {
      text: `
        well i bought myself a poem
        & got myself a record, in order
        to describe some useless idea
        in exchange for the hour's mate

        but jesus christ the lass isn't fare
        & the house on the hill
        just tosses out suns, to keep
        an illision of progress & help
        while the men dance
        to woman's wounded screams
      `,
    },
    {
      text: `
        today's eedle man stares & asks
        where he'll go when the next picture comes around
        & tomorrow's screams, it's time to leave
        all these tasks tower the mind's mound
        but i've got a few tugs in reserve 
        that've been saved for an artifical pound
        & you don't look a bit like me
        so sheeve ur eyes
        & keep your pride
        i'll always be here
        just not always near
      `,
    },
    {
      text: `
        "let those treacherous bastards eat by themselves
                                                          they deserve each other"
      `,
      art: true,
    },
    {
      text: `
        an unfocused lense burns the ant
        twice a day, for that's all is left
        & when satisifed they march away
        beware the commity drum, i say
        for you cannot rock the earth in jest

        love convinced with just a guess
        the child conceived in a minuite, or less
        toss to the ground to be eaten by worms
        makes not a sound except those squerms
        it's all right, just look a way
        for you are alive, & have nolt 2 say
      `,
      art: true,
    },
    {
      text: `
        you see, i'm easy to read
        while a woman follows her idol
        as his face is crushed like a can
        the lead just tightens
        with each passing limp
        so i call the manager
        & ask him for a hit
        but he's off on a special trip
        just pulled out all their teeth
        "to be just like you sister"
        i told him to pack in with it

        my box has just gone
        she & him must've cut the rock
        so i'll be eating again
        all the way to the top
      `,
    },
    {
      text: `
        the sunken sun
        blinds the man
        wishing he had won
        imagening the past

        but i've lost track
        & cannot think about the view
        for i'm lost in the future
        alongside visions of you
      `,
    },
    {
      text: `
        as the ocean's scream pulls me in
        a room's tide destroys my pride
        i'm left with myself in hate
        in a foregn place, til 8
        then i'll crawl back in
        to another place, with tonic & gin
        awaiting to begin, anew

        but what i'm really waiting for
        is a copy, of that body i adore
        & to push my smaller limbs in
        til you beg for the bigger score
        i'll mold you, fuck you
        into something more
      `,
      // art: true, >:(
    },
    {
      text: `
        sitting; not picturing much
        but your face against mine
        then i wake up, to a bell
        & the brick, & some fkn prick
        who takes u out to drink
      `,
      art: true,
    },
    {
      text: `
        a jester with the crown of scorns
        wears his skin that's laced with thorns
        while the king just pours
        & his eyes are bred & shot
        after last night's trip to the parking lot
        but neither of them are able to spot me

        & the commisioned man
        waves his spoons in hand
        trying to very quickly
        to understand
        why he's lonely

        while the little girl
        in her whirlpool world
        grunts & moans
        breaks herself with stones
        to become free

        i can't understand why they won't come 4 me
        but we all, we all understand totally
      `,
      art: true,
    },
    {
      text: `
        the morning of the day of war
        a night before; spent jn a daze of rats
        surrounded by fields of brains.
        just brains looking to score
        the phone rings, & now the war's off
        but it hasn't wore off, now the brains start to dribble
        & the fields an ocean & your all so very little.
        safe & steigh on ur mound of dirt
        & you see Moses drowing & feel so very hurt
        but the lovers aren't leaving, they weren't ever there
        the brains can only lick, you can't bare to stare
        & the few too, who saw the idel fall
        the moon's dragging them to work,
        on the sequal to the car
        so we're left with your afternoon bones
        it's important they stole that star
        q phone rings again, there's no time for a scar
        a voice lay on the other end
        "don't forget who you are"
      `,
      art: true,
    },
    {
      text: `
        little to love
        less to be loved by
        hook line
        time to die
      `,
      art: true,
    },
    {
      text: `
        the green appears from cracks of true
        in some vain hope to get to you
        & just as i had grasped your thigh
        the beauty turns, & begins to die

        & i try
        i try to reason
        with the woman within
        to hear my body
        as it crys, crys
        but she sighs
        she has given her all
        & now, in the face of someone small
        she turns, for something more
      `,
      art: true,
    },
    {
      text: `
        & as i, the man age
        the shadows watch
        & you maidens lay
        the reason i stand
        is for that mindseye
        & all the men
        who are left behind

        they cannot cry
        like i do
        & up high,
        in violence & threat
        i miss them touch
        but in my face
        i feel them much
      `,
      art: true,
    },
    {
      text: `
        stomping soul sold like mackral
        your knees itch like cornflakes
        & my mind trys to follow the tempo
        but my body moves like another's aches
        we're all consumed by this old fable
        but please, try wake
        or at least jazzmendo
      `,
    },
    {
      text: `
        does the lonely one
        think only of herself
        when times are fun
        & the pages won
        & his side is shown
        to be nothing like he owns

        & the songbird lies
        by not moving their mouth
        can the words travel forth
        thru wind & by Gail
        raise the anchors
        cut the sails
        
        "there's a man there, with no water"
        my ocean's vast
        & i'm using our sand
        to turn mother into glass
        so i can recall her smile
        because we've been out
        steady a while

        & my flame hasn't stopped
        i'll be loving, in another direction
        4 3 new miles
      `,
    },
    {
      text: `
        the leaves fell down
        & scattered the crown
        the prince of the air
        she lost her gown
        i grabbed it for me
        while perched in my tree
        i wanted a-new
        enougth to get you
      `,
      art: true,
    },
    {
      text: `
        if she could spend one moment
        bare without hands
        could the tent be moved
        would the dream be crushed
        the mind's eye would sigh
        at the waste of the day
        & the lame brain would say
        nothing about you

        if he could spend, 1 token of time
        & be bare without hands
        could the tent's seem move
        would the dream be crushed
        a mind's eye sighs blue
        at the waste of the day
        & the lame brain goes to say
        nothing about you
      `,
    },
    {
      text: `
        i could call it out
        & forgo my pride
        carry the cross
        gift to my bride

        while the crowd comes
        & pretends
        my lips run deep
        & are alone again

        or quiver at screens
        into dante's terror
        the mark of the beast
        all shared together

        those alone
        cannot condone
        another forgone
        act of god
      `,
    },
    {
      text: `
        if i could unzip
        your seemless spine
        & run my flesh
        up your mind
        would it balance
        like a robin on the line
        or does it belong to another
        like that palastian man & his wine
        i hope it's him
        it was mine for a time
      `,
      art: true,
    },
    {
      text: `
        if i could walk
        understand, i'd run 2 the end
        & if the awful, naked truth
        stops carrying it's hen
        i'll slip past them
        again & again
        til we all
        lost sight of you
      `,
    },
    {
      text: `
        it's dark & sad & i'm reliant on the dance
        whose hands run up, not down
        tipping off my paper crown & make me drown
                                                  drown now
        
        & while your screams i cannot hear
        sometimes hear you whisper in my ear
        not the nostalgic "have no fear"
        but something bitter, like im not from here
        
        didn't you know? didn't you see?
        i gave you my all, but it wasn't meant to be
        & the reason, the reason you may still taste
        not because the food was laced
        but because, because you never wanted methere
        it's just easier, sometimes, not to care
      `,
    },
    {
      text: `
        & if it were to rain now
        every day, i'd row us
        well out the way
        so we can kiss
        with his embrace
        & get all wet
        so i can see ur face
      `,
    },
    {
      text: `
        i look out my top window
        gourgous dark shades of blue
        i peer out the bottom
        no sign of you

        i think of you blindly
        as my hands start to slip
        my body goes limp
        i moan your name
        i stre tch out my arms
        come on again

        i take to the window
        long shades of black
        now i look to heaven
        no-one stares back

        i wish for a carpet
        that i may give 2 u
        i imagine just two
        just us two (2)
      `,
    },
    {
      text: `
        why must you touch me
        can't i just look
        write a changing mind
        in this here nook
        while it's buisness
        is caught on pleasure stream
        & my sense trapped
        my soul on a beam
        i hang on your lips
        as if, to say
      `,
    },
    {
      text: `
        another set of children 4 the zoo
        yes, those ones clamber to know
        do as you do, so see them thru
        fizz them up & shake them out
        hold the rabbit, when it's dark
        share the torch, teach the habbit
        they love it, they'll have it, another proud aunt
        harvesting her bees, trying to reunite
        heaven & earth, while on her knees
      `,
    },
    {
      text: `
        you're a muddle
        it's a wonder who's out there
        with eyes that rape
        & a tounge of grape
        take the next one
        it's a miracle what they've done
        with such hands
        those stubs of war
        they press now
        to the core
        where all those
        have been before
      `,
      art: true,
    },
    {
      text: `
        there is two men
        they share some hair
        & in the time of augustus
        may have housed, in a similar den

        their eyes are different, tho
        & in a sense thru
        hated; all in all,
        an admiration for you

        then a lover, now frightened & black
        her steady strength lays a track
        deploy with heart now, my friend
        a man, i'll take you, to the very end
      `,
    },
    {
      text: `
        are you the right man for me
        after all, all you see & are
        linked to at, but not by me
        i see it in my sleep
        a familiar place with nowhere to hide
        someone to kiss but never a bride
        does it do you right, inside
        can you take me out, outside
      `,
    },
    {
      text: `
        sorry i'm not there
        i'm teaching myself
        to not care, not
        trade nor blink, but
        your smile, & the
        rest of it, is making
        me think
      `,
    },
    {
      text: `
        the feeling of earth leaves a wanting
        & the visions of more shut in
        it's a sad loop found, born without
        everything but we have, evil while
        good mixed with bile, words spoken
        in artifical wind. feelings lost in its
        blades blunt thru, leaving marks
        helping hand, falling down the casm,
        to another land
      `,
    },
    {
      text: `
        i think of you near sleep
        where the son warms & the birds peep
        like a mother making a bed
        wafting the covers above your head
        kissing a touch where you had part
        as i get up, for real
        lingering thru, your feel
        returns in waves, when i'm tired again
      `,
      art: true,
    },
    {
      text: `
        a call, a msg over wire
        2 legs in tandem, 2 alone
        more noise, added to the pile
        later messages; says the phone
        delete that guy he never seemed quite right
        & while you look there
        wishing to die
        just don't cry
        don't cry

        they would've wrote about us
        if you were a bit more like me
        if you had the sense to change speed
        & scrubbed that idea of being free

        stop believing that guy
        he never got it right
        & where you are
        wishing to fly
        just don't cry, don't cry

        a brick flys thru now, but the paper is bare
        her hands had touched once, it felt so good
        but now you're not there, & she crys
        you think she cares
      `,
    },
    {
      text: `
        oh & how it could, could've been
        the next ceasar in cain
        but alas you've wrapped me in chains
        & spat out any unknown good
        for it was not in your design, & what of it?
        if the world did like you, girl we'd be thru
        men would be free while never love
        & all those poor women, go the way of the dove
      `,
    },
    {
      text: `
        the half-pense popstar adjusts his tie
        while the has-been girlfriend, she begins to cry
        zombies surround the stage of a lock of his hair
        & me? i'm barely stood there

        wishing for a keen change somewhere within
        but i believe in us; twin, it only takes a finger or two
        to push down on the throat, make some proper tune
        whose waves'll be felt for days
        like a dying liver, or a failed love
        the feeling of strangling a heart-breasted dove
      `,
    },
    {
      text: `
        pull down now
        all loom, choose
                  loose
        your favourite thing
        
        in all sense at all
        i offer a strong bond
        a man so tall

        an ocean to wade
        nothing but waves
        & kisses, between mine & yours
      `,
    },
    {
      text: `
        some strange part of me is now yours
      `,
      art: true,
    },
    {
      text: `
        thinking, there is nothing better to do
        i could come to you, to warm our bones
        & count our flesh. to sit in silence
        to make on our own accord, without
        other tones, or ghosts. just us
        forever spinning, together
      `,
    },
    {
      text: `
        you must piss, do it now & quietly
        a stream of such intensity
        of returning the little you had, wrapped
        in newspaper, sold by children
        
        you don't understand. it's just a brief break
        before everything is equal again
        but you can't love, not even pass
        but you may feel, & if you can hone in
        on that, you must be real 
      `,
    },
    {
      text: `
        a man once moved my wall, a forgotten
        man. we call him cain; for his sacrafise
        & leave his mother nameless
      `,
    },
    {
      text: `
        it's not fair
        to compare
        any one lover
        to another

        & you are not like
        any other
        nor a lover
        yet

        & your courus touch
        compells me such
        to sit, &
        compare you to nothing

        for your eyes so full
        & body ablaze
        with the beauty
        of life, itself
      `,
    },
    {
      text: `
        another day of the poison nut
        another day another day
        
        i may consume well enougth
        i may love in spurts
        i may create something small
        but nothing to note

        no good love. but that takes 2, sometimes
        making takes one
        no room for poison
        while i am poisoned, but without
        pleanty

        check the fire behaves; according to troy
        cain, & jesus, those great makers of war
        & thought. while i cannot satisfy 1
        little girl, whom has taught me all
        whom i hate, whom asks me to create
        thankyou for this burden,
        i will
      `,
    },
    {
      text: `
        today i have lost; not my lid nor my bottom
        for these make i, for these replaceable blocks
        make castles that wither what i can fear
        their breaths heavy & fair in father's eyes
        he counts them as grains that make up the hour
        that make up the day that creates what i fear
        that i have lost
      `,
    },
    {
      text: `
        she'll take you down to the place where they play
        her sweetheart watches day into day
        & wishes to be someone else, she takes another
        in spite, this one is called her lover
      `,
    },
    {
      text: `
        stand against the wall, on the ground
        your five best friends hath already slain
        themselves, bloodless bodies, no good
        nor sad, not counting what they had
        promise to paint, whit to write
        nor pain to cover up this lonely night

        race against the them, a other
        so hellbent & deformed they'll ignore
        your glory, your life, any story
        in the name of hanging
        in the act of mourning
        without listening or feeling, & the noise you make
        not forgetten nor smelt into any sort of shape

        for it was heard exactly as said
        & you, birthed from what is read
      `,
    },
    {
      text: `
        come up with me, one two four three
        face up, sleep solitude, stay ur hill
        so chug fourth in great rhythm
        have the town hear you loud
        take every last contrarian
        & push them to the ground
      `,
    },
    {
      text: `
        another sound low & constant
        not quite night nor day
        my muscles, my lips contract & shape
        Bethan lays a thousand steps away

        & i continue my search in this pop-up-tent
        for a morsal, a mortal scrape
        of some feather i could take away
        i would hang it up on high display
        i would treasure her deep no matter the day
        i could, but can't for all the feathers i've found
        are bound forever, to a different ground
      `,
    },
    {
      text: `
        whirles & whines in tune of machine
        birds' melodies cut thru, listen
        their plump bodies produce the enigmatic chord
        who learns to do all, but whistle

        her loss again & again
        constraints his solitude
        without meaning both collide
        to produce songs that destroy pride
      `,
    },
    {
      text: `
        have a dream, write it down
        you were man, who stuffed a clown
        come in from behind steady now
        her big led nose trembles, legs reach out
        there was no doubt, she loved it anyhow
        you won't be back though, there's more to film
        more to do, anything
      `,
    },
    {
      text: `
        what pleasure to feel by my own
        would guide me forth, a marching tone
        many untuned, from broken minds
        while mine pretends & whines & whines

        whose pleasure then is subject to seek
        for his next meal & to concure the weak
        frail is brittle & love is long
        true desire is to sing good song
        true pleasure is desire to be strong
      `,
    },
    {
      text: `
        my home lives, on hills & men
        & women who love the green
        as much as i, inherit the
        taste, taste the waster who
        wastes on & on to folk like you
        but see much the same & never
        fear. for the end is far, or close
        truely duelality lets you stand &
        die; but my home lives, as do i
      `,
      art: true,
    },
    {
      text: `
        you don't scare me & i don't love you
        though i think about you i don't 
        think of you
      `,
    },
    {
      text: `
        his light is glaring down noe, a thousand tubed bulbs
        those you find in rushed toilets & dingy late night clubs
        your hate will out-shine him despite the murdered kin
        & whenever i begin to describe you i'll have lost where i've been

        i hate my giftless vice but not as i loafe you
        you've given me everything but now i make anew
      `,
    },
    {
      text: `
        don't knock so certainly i'm locked up in a state
        terrified of it getting late
        & praying for that girl, the sun, to find me

        confide in me, as i step back into old ways
        still nervous of all days
        & the monotomy each new one carries

        now i'm feeding limbs thru rented holes
        slowly slowly growing old
        & wishing for that boy, the moon, to cast his wand of pleasure
        that'll make me escape
      `,
    },
    {
      text: `
        the candle's flame burns steady
        it's wax holds her skin
        you study her hairs & naïvely
        enquire where she's been

        she answers hardly with a smile
        & pushes her foot toward your trouser leg
        you hope this lasts a while
        but your inexperianced movement
        shows cracks in the amusements
        
        & her rings start to bleed
        for another mans gents
        now your feeling silly
        now she has you
        
        she'll haunt your dreams 
        for twentyone days
        then you'll see her seem
        & it'll be normal again
      `,
    },
    {
      text: `
        pour that man another drink
        for him & he reluctant to think
        miss the moon & it's blocking grin
        don't think of women, kill kin

        hold the stone of yesterday's drown
        miss carousel threw that clown
        think of her now, with perfect follicles
        she'll stay with you, follow the cues
      `,
    },
    {
      text: `
        i'm waiting, for either her
        love travels far
        miss me dear
                    don't fear
        it comes, allways does
        expect when it doesn't
        even get near

        but trace now you got here
        what men have become
        do you share their bones
        & devow what she's done
        & wish what she'll do
        to you, after she's done
        with them
      `,
    },
    {
      text: `
        when last you opened
        i came, we stood
        & hated once again

        ur perfect mind, the
        steady bum march
        again with everyone

        for they're yours child
        as i am you
        as water flows
        & returns anew
      `,
      art: true,
    },
    {
      text: `
        the man i loved, hath aborted
        their half-baked plan to live anew
        sent them up with holes for hands
        after snorting my lunch, for the tinpot crew

        he who pulls me away from comfort
        turns his back, for me to roll in the grass
        my eyes water when i see her hairs
        but my muscles tear, as i'm dragged & smashed
      `,
      art: true,
    },
    {
      text: `
        child i loved once
        up on the moutains, the musky river
        take my hand, hold your golden mirror, i hate
        you hate i suspect, Isaac
        the next man
        or the one before, i came
        took your foot, the grass, the green, the peace, the pain
        now left with the taste
        once i loved
      `,
    },
    {
      text: `
        gamer gaming gamer game
        who plays 4 time, be so lame
        the keys of life
        easier to make up, than to play
        i play 2 win, just today
      `,
    },
    {
      text: `
        dreams a mean, temperary & gay
        stills of life, common, means to stay a way
        shot of all ambition
        thrown wayward, bright fading candles pass
        fly some time longer, don't transition, don't be crass
                                                        
        they'll love you from afar
        they'll hate from further back
        fuck the noise, avoid the tar, get yourself a snack
                                      (prepare for attack)
                                      (purposful this rat)
      `,
    },
    {
      text: `
        how lovely it would be
        to be controlled by me
        for my fingers to encompass your mind
        for your feet to not need to stand
        
        lay deep now, still
        let the river of dreams widen
        feel a slight thrill
        float down & confiden
      `,
    },
    {
      text: `
        god may make a slip
        sometimes dogs eat their sick
      `,
    },
    {
      text: `
        how horrible to look up at night
        & not know if that's a star, or someone's light
      `,
      art: true,
    },
    {
      text: `
        under her design
        at her pace, at her time
        her restless body, screetching mind
        "tear all you've maden
                            it's burning time"
        
        her gown of armour, her body of red
        she smiles familiarly, it's time for bed

        sit up tight
        take the knife
        take the eyes
        give us the night
      `,
    },
    {
      text: `
        perceive us few
        control me & you
        limbs to bare
        felt everywhere
      `,
      art: true,
    },
    {
      text: `
        a feeling of power, one of dependance
        the allmighty whim, of the common ape
        
        the shrikes sound different 
        but im sure the tone's the same
        the pressure to excite to
        in new kinds of ways

        before the old catch up
        & explode all our fun
        with their broken crys
        of a war never won

        excite me now
        hear my shreek & cry
        in controlled tone
        of a world which may whisper why

        from behind her closed curtains
        within shallower minds
        whose duty to confuse
        cuts thru the wise

        no matter they've died
        it my upmost pleasure
        to have heard their cry
      `,
    },
    {
      text: `
        don't you wish it were yesterday tomorrow
        wish everyone else was sane
        give you all the money
        let me think about the fame
        wish for that lover 
        not to look with such destain
        let you mold her
        into something more sane
        wish to lift your burden
        rid you of your shame
        rid you of any living soul
        who forgets ur name
      `,
    },
    {
      text: `
        stairs keep churning
        weather keeps burning
        matter keeps weaving
        i wish they'd keep it down
        i'm trying to sleep (now)
      `,
      art: true,
    },
    {
      text: `
        one moment
        to change a life
        keep a lookout
        & a steady trife

        cut a flower
        to meand a man
        keep him steady
        to go out again

        flow your river
        free a son
        love & peace
        for everyone

        but keep
        you will see
        without posesion
        is slavery
      `,
    },
    {
      text: `
        if i had a loving hand
        would she strike me clean
        could say she what was meant
        maybe meant that is said
        horrifically mean
        compleatly unseen
      `,
      art: true,
    },
    {
      text: `
        knock me out
        4 oldtimes sake
        & i'll never make the same mistake
        we'll never make the same mistake

        i see the lines on ur perfect face
        a queue forms for the others to race
        the hurricane picks up at such a pace
        but there is no case to win u back
        it's just a silly self-attack

        there's no time for this i know i know
        but then what's driving ur thickal libido
        & who's that riding in ur car- oh
        there's hope though, if we both fast
        our bodies will last- no
      `,
    },
    {
      text: `
        i open eyes
        after visiting most ways
        those i dispise
        & that'll have both sways
        but nothing i seek
        that which'll hold me allways
        she's asleep
        i cannot control her these days
        so i feel
        nothing real
        even a call
        from a far away field
        by the one
        whose lived 3 lives
        must curl up
        & pass aside

        but i'm alive
        & i am able
        a lone knight
        from a daytime fable
        my enemies wide
        carries many noses
        commands the skies
        & grows to many my size
        while i walk around
        to find a place to hide
        a simple task
        but not well last
        
        for my final act
        an attack, on the crack
        in open air
        i'll thrust in bare
        find a chair
        lay & stare 
      `,
      art: true,
    },
    {
      text: `
        welcome member
        my throbbing ghost
        tourched thru touching
        spoken devil toast

        my lord a buried beaut
        a ghost akin to a neut
        his shrunken shining tail
        your gold & lusted whale
        tells the tale, of another fail
      `,
    },
    {
      text: `
        past the blueish glow
        a square in the dying sky, so cold
        its pure whites pierce any leftover soul
        that sky with its whispering tones
        of anteraurge & a life that only
        such a man knows
        
        but this sky a woman
        who comforts & holds
      `,
      art: true,
    },
    {
      text: `
        but now there are no roads
        not travelled by tired minds, who cannot explain
        why it may be or why they're in so much pain
      `,
      art: true,
    },
    {
      text: `
        or could it be, are they over there
        past the birds i never fed
        past the drums of waste
        past mice i left in a cage;
        that time too early
        time to paste
      `,
      art: true,
    },
    {
      text: `
        your words are read
        a voice mangled
        & a head put to rest

        a bite on my rest
        lifts the scars on my chest
        to tune of bert & blessed

        a dance put on by the silhouettes of babies
        of animals who long before us left the path
        just bare enough to tred upon
        with hooves of dust & jets of love
        those tubes hadth just betreyed
        those inside the caves
        so we dig up their crude bodies
        & put their eyes in the shade
      `,
    },
    {
      text: `
        what lives up those stairs
        within the door, whose white
        stands bare, & i picture it open
        & her hair hangs out, quite
        the unpleasent sight
        my face pulls
        as she lulls
        & stares & pushes
        herself back from the light of my room

        in that tomb i call, blue spots form on the wall
        & it's percieved again i'm not too tall
        so i take out my palms & begin to crawl

        now the door left open, i hear it talk
        "go pluck a flower, choose any stalk"
        while i'm taking the oposite of a nice long walk
        the tempting hindge, leaves me on the frindge
        one so bare, but if you are there
        don't stew
        it's just me & you 
      `,
    },
    {
      text: `
        i taste the day, it tastes away
        as if to say. have another
        i'm riding that way, the hooves are loose
        my blood is power, my body is weak
        
        & if i do burst as it may seem
        promise to being me out & reem
        hold me end to end like a medevil freak
        tell the procession i was never weak
      `,
      art: true,
    },
    {
      text: `
        out on the webbed wall
        pass planted flowers play
        i gift you a football
        but you've thrown the boots away
        & now i say
        in echo'd wind
        with head agape
        lust flowing in
        better than running out?
        to greet a lover, have a mount
        why pour water from the same stout
        just keep her hair glued to the mouth

        but one day
        when my fingers go away
        her piolet spins & crashes
        my echos fill the ashes
        of any brave enough to pass us
        & the thickle masses
        
        like a moth on my skin
        that i foolishly sent to the next dimention

        like a line on a leaf
        the only thing i fear is grief
      `,
    },
    {
      text: `
        miss, our old ramnce
        time b4
             b4 frogs ripped apart
        insissions in the flesh
        unforgiven, ourselves
        lost b4
             b4 dark changes
             2 light
      `,
    },
    {
      text: `
        my generation
        deterioration
        flagellation
        abosolute condemnation
        like every other generation
      `,
      art: true,
    },
    {
      text: `
        coh benant
        lenttenant
        do you know what's going on
        they're giving me a house for this
        i think you know what's going on

        the inconsevable edge
        makes perfect sense
        when my console love
        dense
        yards it's way
        everyone else ran out of things 2 say
        freightened of her way
        ding day, we hate being alive
               ofcourse you do, our little feet make on stride 
      `,
    },
    {
      text: `
        my sense of time still's a bit off
        all u aloff losers
        are wirting the same stuff
      `,
    },
    {
      text: `
        the discourse flies out
        & we shout & we shout
        trying to get this man owlt
        & she pouts & she pouts
        they're saying funny words to me
        all those ways it was suppost to be
        & it's strange now, the way we hear
        reduce anyone to tears
        ...or just their ears
      `,
    },
    {
      text: `
        walking these steps
        climbing this shit pryamid
        my heads of a plate
        i'm slightly delerious

        i thought this single act
        would last us forever
        dose the observer 
        is she there?

        understand: there is no moments
        there are no speed
        you are now please
        make a change
      `,
    },
    {
      text: `
        this is threapy 2 me
        writing bout the ways things r suppost 2 be
        why can't anyone see
        oh yeah it's just me
          it's a pitty i'm wrong
          u see, if everything had only
          conforted we'd be
          all sorted
      `,
    },
    {
      text: `
        i can't wait to love you
        like all those years ago
        i can't wait to hear your heart
        & never let you go

        the sweet seldom of her touch 
        is all i yearn to feel 
        that endless sea & me, & my friendly eel
      `,
    },
    {
      text: `
        livin's not just mostly wasting time
        it's watching her pass by, that's not fine?
        i'll let her know, 
                              next time she's round

        not particularly responsive
        though always on,
              are we doing anything tonite?
        yeah, watching others
              as they were some other time
      `,
    },
    {
      text: `
        the heard infront the future behind
        u think, u make love to all mandkind
        bbut their brightness, all the beauty
        it's too much
        too much dressed in others
        & packed beside you
        you don't dare look, but they do, they do
        pray, play for them, swag thru
        their hands can't capture, light passes true

        & your
                the artist you are
                                    the human becomes to you
      `,
    },
    {
      text: `
        don't be scared friend
        it'll pass, only when due
        & we'll make it me & you
        & all your fears, like time
                          will end
      `,
    },
    {
      text: `
        zuma mountains out of reach
        lips gone, spoken soft
        rocks of pure, packs that teach
        kiss us back
        in a cloudy peach
      `,
    },
    {
      text: `
        "all energy flows according to the whim of the great magnet
          what a fool i was to defy him"
      `,
    },
    {
      text: `
        walked these grounds
        stained & again her voice
        those sounds scar senseless
        wonder around ponder her nose
        what, take my mind
        make it real
        which am the fool not 2 feel
        free myself distract me now
        your astral pull
        her deep devow
        not there, not nothing
        crys & froathing
        take me please, leave my mind
        leave me bare
        leave me kind 
      `,
    },
    {
      text: `
        captn on my love as i
        left you now for good your
        crisp packet medels i not
        for once understood &
        now your eyes the daggers
        chase me where i stand
        & whose command is this
        sorry body under now wander
        this is no place to loiter
        i have some other
        battles i've signed onto
      `,
    },
    {
      text: `
        i lay here, straight metal
        admiring the nelsonic beauity
        in that fallen tree, its traditions hazel'd
        but the worms don't know
        we took their soil years ago
                   it's not here tho, never known it
                   just that strong brown haze
                   that killed the bizzness man
                   before the fire could spread
                   but it jumped 
                                & skipped 
                              
        to some far away land
        & now the grounds smell funny
        & girls & boys beg, say there's no hope
        for the flys to carry them out high
        times have never looked better
                            in terms of human life
        why don't you join? in their circles
        too flat to roll too many to ignore

        such a bore
        such a lover letter never arrived
        how it could've been, but i had to go & lie
        now we're all down on the ground
        & who am i to call out & say
                                      "there's gold
                                      there, keep digging"

        "he's higher than us all" you snap back
        that's true; tho i don't rekon he's on the
        same wave-length, as me & u
      `,
    },
    {
      text: `
        my eyes popped out my head
        & brain splattered on the wall behind me
      `,
      art: true,
    },
    {
      text: `
        my flesh betwix my skin
        dainty fingernails push in
        destroy the skin
        the strings
        you hated everything it bringed
        repent repent
        your miricle
      `,
      art: true,
    },
    {
      text: `
        i'm sorry little one
        i've murdered, must be a dozen
        of your lovers; father, sister, son
        & now my hands set upon another

        i'd brought it you see
        using coins i found left-over
        you were never meant to taste its glee
        or follower he to the dumpster

        & now your mother & brother
        will never again once fly
        you my daughter, were born 2 die
      `,
    },
    {
      text: `
        my woman's heart beats somewhere
        mine beats alone
        she the one im meant to be with
        answer when she rings the phone
        not bother with my feels
        of lonely indision & pain
        ring her when i have the answer
        ring her when it's not the same
        i fear that's the fate for me
        no woman, no change, no time
        i look out at the fed birds
        & scrub the kitchen grime
      `,
    },
    {
      text: `
        mr breck do all your characters read the same books
        they've certainly shared looks, so i pass
                                           i don't feel alone

        mr breck do you really give a fuck
        your tattered flags offer nowhere to look
                                  as i cross, you case me

        breck man your shoes need sweeping
        breck girl you're better off staying in
        my sweet breck child,
        dont play in the road
      `,
    },
    {
      text: `
        i don't feel old
        i feel old, the lies i've told
        told long ago, ask him
        from then, do you feel old?
        "yes" he says
        i don't feel old
      `,
      art: true,
    },
    {
      text: `
        what a purposful day
        filled with beautiful things said & letter delivered
        the girl with greening skin thanks the god within
        her postman loves her most,
        that the city forget her
        but the birds remember & grabbed the letter
        the only address left
                         return to sender
      `,
    },
    {
      text: `
        check your arm
        how's the skin
        salvation couldn't lie within
        birds drop feathers
        do they remeber
        how it feels to die

        the baby coulnd't tell
        then he forgot to scream
        the rest came back but we used it to eat

        now we're out of drink
        explain how to think
        the bird remembers, now starved, it was too hard to think
      `,
    },
    {
      text: `
        where does it go
        what did it say
        who's it behold to
        will it save me?
      `,
      art: true,
    },
    {
      text: `
        teeth chatter, their wiring's fried
        left in the rain, no-one could've survived
        though i seem to be moving
        someplace within
        the gift of searching
        the greatest sin
      `,
    },
    {
      text: `
        the teacher thinks it's all been taught
        & their students are all out of thought
        choosing an axe, it's all for nort
        it's all for same, your pre-disposed lane, the will of the game
        but the pre lies within, alongside all those twins
        that shake for fame, for that you must maintain
        the lame, the ill, an idea of those frivolous thrills
        an indulgence of those daydreams you must kill
        to live the future with all your will
        & grip a lover with all your skill

        be her child for an unknown while
        she'll be your son until a foreign battle won
        petite war of intimancy & pain
        with the great prize of love & gain

        then you'll tell of hell & how the apple fell
        to children of gel that live by an unknown bell
        & if you start to believe these can't be caught
        think of all the battles fort
        all that's lost in a grand abort
        your mother strung up & your father ripped apart
      `,
    },
    {
      text: `
        the crowd of killing
        men of war
        women of stadning
        oh so tall

        i've opened my eyes
        for the upteenth time
        a counter-balance
        your dream of mine
      `,
    },
    {
      text: `
        an object is full
        of souls & lust & life
        it's curved like a knife
        & moves like a fight
        while it's only heard at night
        it speaks thruout time
        pretends that is fine
        this gorgeous sense of mine
        for when i lean inside 
        & begin this preach of kind
        those gouls run & hide
        from what appears outside
        let's hope they learn to glide
        & trust ourselves to stand
        for this place is a land
        filled with many hands
      `,
    },
    {
      text: `
        i move quickly & close
        cross each corner & imagine a ghost
        i'm missing a few thoughts yet
        or could it be i just forget
        those times i post in fear & haste
        familiar walks i'm sorry to waste
        but now without your face
        i'm touching myself to a picture of ur waist
        a dimented special grace
        like a selfish embrace
        observed by your lover 
      `,
    },
    {
      text: `
        do u think? does it come true?
        a cat on a table, a postcard for u
        place it on her platter, sounds we never knew
        knock him off with a cough & watch it all straight thru
        help the clouds with a frown & stumble again u blew
        the same shape from now til 10 then change the tune
        but it lingers as a finger & coats in shades of blue
        
        as you move in mimicks
        to the beat that fidgets
        but only imagine minuites
        
        then go off to stiff glue
      `,
    },
    {
      text: `
        can you sense it coming on
        the steady moaning picks up speed
        troffs are filled with feed
        & you have the need
        to climax & heid

        while you know here u are from
        do you know what's true
        could these monsters be just like u
        & have you the means to see it thru
        this beautiful thing u want to do

        & is he bound of flesh
        would you bite til nothing left
        could ur hands grab the broken mesh
        to fetch
        another one crying
      `,
    },
    {
      text: `
        can u leave, please
        i was trying to breath
        in grace i could do
        with a large, constant embrace
        i'm just left replaying
        like a singed disgrace
      `,
      art: true,
    },
    {
      text: `
        is any part of me still there
        behind all these years & tears
        left uncared for & in fear
        from what is not here
        but may be hear, but no
        somewhere in those gears
        these waves of wind
        those souls of sin
        i fantisise about turning meself in
        but where would i begin
        it's better to make up games & win
        or to pick a player & make her kin
        but where has she been
        what does she know, not the snow
        the real thing with sleet & wind
        that chimes the bell a mother would ring
        but there's no such thing
        it's just the end & me
      `,
    },
    {
      text: `
        from the fourth day u went away
        i knew, tho vauge
        in your decay
        there'd be much 2 say
        as they
        attempted their way
        perhaps in fingers & nails
        painted snails
        pervail, someday, the weak
        in 4 freak weeks
      `,
    },
    {
      text: `
        punish me my lord
        ignored like our bins
        waste of rubble, grace of trouble
        who knows where i've been
        & where i'm going- that's the sin

        i've heard of ariel tails spun against the wind
        seen the block & felt the air as it courses in
        taken the piece that robs me now
        but gives, gives a while
        blunt she stands with sand 4 hands
        & falls down, while he smiles

        the anger nor the pink can lift me from my perch
        no matter the feeling i cannot rid the hurt
        so i quell & sell myself in this cell
        while bells fall down& drown
        the touch, tho not much
        can be done now
      `,
    },
    {
      text: `
        i'll take you out
        i think, on a rink
        fish below bob & blink
        their gills pulse, think
        the rink, the brink
        the edge, the sink
        an ocean's tide kinks
        a rude plunder
        an intruder under
        sitting in silence
        hearing the thunder
      `,
      art: true,
    },
    {
      text: `
        a cancelled feeling
        your burning meeting
        pause familiar greeting
        feels like a beating
        or something fleeting
        where there's no netting
      `,
      art: true,
    },
    {
      text: `
        i sit with knowledge palms
        automatic legs
        & stiff arms
        imagine your quarms
        your face in that place
        nowhere near the farms

        not fields of pasture
        something that won't last u
        akin to a zoo
        filled with me & you

        what to do who 2 call
        what to say when i take that fall
        where to do anew, someone tall
        someplace far
        but your not there
        nowhere at all
      `,
    },
    {
      text: `
        have i stole
        this love of mine
        a goal, fortold
        in forgetting spoken tounge
        long before in rhyme
        as the phone rung
        in the time, dying
        for a taste, on your knees
        not begging no please
        wanting to apese
        or freeze

        senseless needs
        your have the keys
        the world a box
        untie her gown
        stand at ease
        & thrust
      `,
    },
    {
      text: `
        in modernirity & shame
        i sit to play the game
        & a smile betwix' my face
        as i lay the blame
      `,
    },
    {
      text: `
        know patience
        & her scars above
        ur head ur rest
        the best, behest
        your cruel incision
        a long drawn decision
        delirious inquisition
        precision, once
        thwice, alas the vice
        driving god's dice
        down 2 the ice
      `,
    },
    {
      text: `
        if i could lift
        in this moment of fabric
        etch into your loom, ours
        & hours, spent un-monouvered
        in idel jest & boners. stag
        unlike animals live in rags
        similarlly still placed in tags
        still still, not dressed at all
        naked & all, posed 2 fall
        though no edge in sight
        despite your troubled might
        there is no height, so you just smack
        you hack, loved
        but not like that
      `,
      art: true,
    },
    {
      text: `
        when awoken from drugless sleep
        my rested bones & eyes peep
        onto that other abstract street
        where children play no matter the day
        with lots 2 say, in that pure way
        not full of unless verse
        nor understanding of their curse
        in boat & moat they float away
        to a darker place, where you cannot race
        today
      `,
      art: true,
    },
    {
      text: `
        a child & his key
        that's you & me
        all that we will be
        together in parts & abel
        like a fabel, or jail
        in cells that twitch
        & stare, in there
        within been sin
        common roads, shark fin
        with plants 2 see & be
        you & me
        around ur eyes 2 be free
        within ur pants to come & see
        forgive tea
        forget breakfast
        we'll starve on eachother
        & paint like our mother
      `,
    },
    {
      text: `
        good this night we share
        us, the pair, & the oranges
        don't stare, except there, be fair
        to twin & fin no matter where been
        in great grape goodnight we'll win
        to begin again in stein & fie
        to remember til we fly
        under the beat, front to the sun
        you & me- forever begun
      `,
    },
    {
      text: `
        isn't it instilled 2 worry
        to keep a tally maybe mary
        then float off to a sky, see-thru
        another familiar set of eyes
        a flurry of liues, unbornonst to the speaker
        so you sit & think about getting weaker
        then stand, on the brink of something deeper
        sink & hail to the master
        
        but you go faster if only 2 outlast her
        in chains you never could disipher
        & how you see them too
        in any old loon, the young ones 2
        though not within you
        no matter how long u sit & think it thru
        so run, find the edge, & overcome
        the everlasting battle has just begun
      `,
    },
    {
      text: `
        meet meat it's easier on streets
        feeling fleet u turn to ur brother
        rather meak. stand with ur feet
        whichever means & actions
        make it discrete, then lead
        or listen, your mission disission
        nuclear fission & war
        women in war
        no orders at all
        no great call, big & tall
        just a bunch of carz
        groups of jafars
        hypnotized by afar
        to begin anew
        like me & u
      `,
    },
    {
      text: `
        my cloud is full of pain
        & the rain runs from tricky game
        tell me 2 feel shame again
        from an unknown plane
        abstract hurt, lackluster spurts
        & the woman made of sun
        promised to rise from dirt
        & protect everyone

        when you come to internet terms
        & look past the world, into the ferns
        be sure to yern
        head on 2 learn
        tie urself to the stern
                                & love
      `,
    },
    {
      text: `
        bit & bat this & that
        can't believe my mouth, did
        in a dream, stuffed with creme
        those precious words
        to such a fiend

        to little too
        hence 4th be with you
        swimming in a melted pool
        not cool, no love
        fits me like

        something i'll never do
        get close 2 u too
      `,
      art: true,
    },
    {
      text: `
        i came in & went to see a person
        that i'd met
        his hair were cheap & fuzzy &
        her cheeks had been wept
        lying on my tummy, i went to
        make a move
        but the phones been called,
        she's blocked both doors,
        & a boot feeds my dick

        now they liquid's brown, fuzzy & kept abrick
        he's taken my hand like eros in mud
        she's chopped it off with a reyt loud thud
        i'm crawling in skin & allmighty heaven
        above together crowds, fighting in the street

        i'd like to live forever now
        you try & kill the weak

        but it can't be done
        too much sun & fun
        we've had a tonne
        of ambiguous jest
        shat across ur chest
        for the festival
        where ur testable
        & changing but
        only on the surfacelevl
        detestable i know
        gay & slow
        chairs i throw
        2u
      `,
    },
    {
      text: `
        you follow the figure eight
        it appears late & lame
        spot inperfections that's the game
        find its crust, like the bush
        go on & imagine fame

        that's no way, to live
        you must keep your head
        from going the way of the siv
        pouring & borring these pieircing deep eyes
        taken them on the ride, you'll survive

        know your pride & its limits
        listening to their words while you fidget
        exist without bordensome ghost
        have patience in correlation
        to those who love the most
        
        (outward love, unlike her ghost)
      `,
    },
    {
      text: `
        meet meat it's easier on streets
        feeling fleet you turn to ur brother
        rather meak. stand with ur feet
        whichever means and actions
        make it discrete, then lead
        or listen, your mission disission
        nuclear fission & war. women
        in war, no orders at all
        no great call, big & tall
        
        (just a bunch of carz
         groups of jafars
         hypnotised by afar
         to begin anew
         like me + u:)
      `,
    },
    {
      text: `
        isn't it insilled to worry
        to keep keep a tally, maybe marry
        then float off to sky, see thru
        with another familiar set of eyes
        a flurry of lies, unbernonst 2 the speaker
        so you sit & think aBout getting weaker
        then stand, on the brink of something deeper
        
        sink & hail to the master
        but you go faster, if only to outlast her
        in chains you never could disipher
        & now you see them toc
        in any old loch, the young ones too
        though not within you
        no matter how long u sit & think it thru
        
        so run find the edge & overcome
        the everlasting battle has just begun
      `,
    },
    {
      text: `
        i see the finish line
        & i don't speed up
      `,
      art: true,
    },
    {
      text: `
        like something awful moves
        something i can't explain
      `,
    },
    {
      text: `
        slabs ocupy the paths
        mallow the sparrow flys above
        doing what u never could
        a breeding heart & jealous dove
        never chasing the sholder shove
        just prayed for the one above
        mother would be naked
        & the water would be shallow
        but you can fly now
        hopefully there's no flood
      `,
    },
    {
      text: `
        just eat again
        get high again
        your worth it 2 feel
        don't settle 4 reels
        get up & kneel
        and when there's no-one
        left to kill, you'll
        know to have won
      `,
      art: true,
    },
    {
      text: `
        man is sound & cuts his waves
        tho meant well know with nothing 2 say
        i twirl & dance to mysterious tones
        then the next day arrive in papers & phones
        that noise in their mesured way
        incapablew of living another day
        but now do it anyhow
        4 the mind cannot comprehend the town
        full of mouths, slathering hot
        so burn them down
        forget me not
      `,
      art: true,
    },
    {
      text: `
        no time to wait
        no patience to feel
        & with nobody hear
        is anyone real

        i can imagine us
        pushing up closer
        & as the other erupts
        hands move 2 hold her

        imaginary limbs designed as my own
        a slegh of horses promised to take us home
        as they weive unfamiliar monotanus sound
        you yern to get off & feel the ground
      `,
      art: true,
    },
    {
      text: `
        what ugly streets for a soul 2 fly
        which barren sheets 2 choose to die
        & when i look up at the vacant mist
        i pick up a candle
        & wave my empty fist

        it doesn't happen like this
        i cannot flow like you know
        i cannot dive in bliss
        we must go slow, but kiss
      `,
    },
    {
      text: `
        this cruel insission
        of the mind
        that claws its flaws
        & pushes out kind
        
        i pursue the few
        that come into view
        but that's not enough
        never, always 4 u
      `,
    },
    {
      text: `
        lean-over & whisper
        there's nothing-between us
        xecpt the end-less river
        a rope
        & a pair of tweezers
        
        if you could stretch
        knees up
        & account 4 bushness
        
        then i would shout
        for us, over there
        it's 'im that's fear-less
      `,
    },
    {
      text: `
        how i, now i come 2 u
        wrapped like glue, potted
        like some animals do
        get thru, make haste
        there's crowds now, funnel
        thru the tip around to chase
        infront of that place
        divided on stage
        earn their page
        woven again, elsewhere 4 a change
        only offer for a train
        for away snowy lanes
        close rushing blood vains
        & stains
      `,
    },
    {
      text: `
        express urself
        create world
        live in it, curled
        lie-in, feel frilled
        but never filled
      `,
    },
    {
      text: `
        all the time is yours
        thru all the windows & floors
        all the cracks & wars
        spears sharp & plenty
        held not just by the enemy
        but everybody
        so few, & you
        staring out
        wondering what not
        to do
      `,
      art: true,
    },
    {
      text: `
        i hold my life out 4 something more
        god we're standing oh so tall
        look out in love, hear you all
        oh my god there's nothing there atall
      `,
      art: true,
    },
    {
      text: `
        you can't do that sitting at the laundrymat
        crying out to statues, seeing if u can get that
        lying on their faces sedate us chase fuss
        make up shake down, living in this rooster crown
        the middle is burnt down you've been dying a while now
        check ur oracle anyhow- he knows how 2 dance

        loosen ur pants
        unbuckle ur shoe
        you know he's going to get in u

        the galaxies ragin' on ur nothing like ur old mam
        this shoulder weights a tonne, & i got nothing going on
        but fires still fighting up an experation on ur foot
        keeps u from getting out, & shouting around what's about
        look around out-loud amke sure no-one's getting owlt
        time to pounce, get urself down to trance

        move with ur hands
        think it all thru
        see how she gets into u
      `,
      art: true,
    },
    {
      text: `
        tall against the floor u crawl
        in moments withing 4 it all
        sending drums via space-man runs
        running out of funds til tomorrows
        learning how it's steep, & weak
        to not wake you in ur sleep
        so i peep

        now the lights are on this side of the house
        both filled with mouse memories
        dreaming of cattle vercetamies, lexture me
        why don't i feel as strong as you
        & i do, when will you come thru
        won't my building last
        won't my limbs thrash
        can you see my leesh? 
        sheesh, good job it's breif

        but it's been forevers now
        funny how, those word's meanings
        cow & caw, against the call
        with it all, but not alongside
        it all, it's all small & within
        my pocket, my twin space kin
        it's been a while since i've cried
        & been allowed
                        to let you in
      `,
    },
  ];

  const TAB_WIDTH = 4;
 
  if (!POEMS.length) return;
 
  function shuffled(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
 
  // the ar t page only shows poems marked  art: true  (or all, if none are)
  const isArt = document.getElementById("poem")?.hasAttribute("data-art") ?? false;
  const all = POEMS.map((_, i) => i);
  const marked = all.filter((i) => POEMS[i].art === true);
  const pool = isArt && marked.length ? marked : all;
 
  const order = shuffled(pool);
  if (isArt) {
    // a few more shuffles, so each trip round the picz pairs them differently
    for (let round = 1; round < 20; round++) {
      const next = shuffled(pool);
      if (next.length > 1 && next[0] === order[order.length - 1]) next.push(next.shift());
      order.push(...next);
    }
  }
 
  let root = document.getElementById("poem");
  if (!root) {
    root = document.createElement("article");
    root.id = "poem";
    const nav = document.getElementById("nav");
    if (nav) nav.after(root);
    else document.body.prepend(root);
  }
  root.classList.add("poem");
 
  const bodyEl = document.createElement("div");
  bodyEl.className = "poem-body";
  root.replaceChildren(bodyEl);
 
  function expandLeadingTabs(line) {
    return line.replace(/^[ \t]+/, (ws) => {
      let col = 0;
      for (const ch of ws) col = ch === "\t" ? col + TAB_WIDTH - (col % TAB_WIDTH) : col + 1;
      return " ".repeat(col);
    });
  }
 
  function toLines(raw) {
    const lines = String(raw ?? "")
      .replace(/\r\n?/g, "\n")
      .split("\n")
      .map((line) => expandLeadingTabs(line).replace(/[ \t]+$/, ""));
 
    while (lines.length && lines[0] === "") lines.shift();
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
 
    const indents = lines.filter((l) => l !== "").map((l) => l.match(/^ */)[0].length);
    const shared = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => l.slice(shared));
  }
 
  function renderBody(lines, allowHtml) {
    bodyEl.replaceChildren(
      ...lines.map((line) => {
        const el = document.createElement("span");
        el.className = "poem-line";
        if (line === "") el.classList.add("is-blank");
        else if (allowHtml) el.innerHTML = line;
        else el.textContent = line;
        return el;
      })
    );
  }
 
  let pos = 0;  // where we are in `order`
 
  function show(newPos, updateUrl = true) {
    pos = ((newPos % order.length) + order.length) % order.length;
 
    const n = order[pos];  // which poem, as a position in POEMS
    const poem = POEMS[n];
    renderBody(toLines(poem.text), poem.html === true);
    root.scrollTop = 0;
    setSound(n + 1);

    if (updateUrl && !isArt) {
      const hash = `#${n + 1}`;
      try {
        history.replaceState(null, "", hash);
      } catch {
        location.replace(hash);  // fallback if a browser blocks replaceState on file://
      }
    }
  }
 
  const step = (d) => show(pos + d);
 
  function hook(el, n, label) {
    if (!el) return;
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", label);
    el.addEventListener("click", () => step(n));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.click();
      }
    });
  }
 
  hook(document.getElementById("prev_button"), -1, "Previous poem");
  hook(document.getElementById("next_button"), 1, "Next poem");
 
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
 
  if (POEMS.length < 2 && !isArt) {
    const arrows = document.querySelector(".picz-arrows");
    if (arrows) arrows.style.display = "none";
  }
 
  // poems.html#12 opens poem 12; with no number, start on a random one.
  function posFromHash() {
    if (isArt) return 0;
    const n = parseInt(location.hash.slice(1), 10);
    return n >= 1 && n <= POEMS.length ? order.indexOf(n - 1) : 0;
  }
 
  window.addEventListener("hashchange", () => {
    const p = posFromHash();
    if (p !== pos) show(p, false);
  });
 
  show(posFromHash(), false);
})();
