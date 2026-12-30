/* Episodes 5 to 8 */
EPISODES.push({ n: 5, voice: 1, title: 'The Siege of Little Dreading', about: "Every autumn the first years must take a village by force. The village has done this six hundred times, and it has made sandwiches.",
thumb: 'village | c:odo horror @470,890 s2 pose:up2; c:maud evil @1000,890 s2.7 pose:hip1 flip',
credits: [['The children', 'Not the children! (Derek)'], ['Cake', 'Mrs Pim, 91'], ['Defence', 'Maud, 6']],
script: `
@bg village
@music march
@cast vorn shout
vorn shout! [cu]| THAT IS LITTLE DREADING! IT HAS STOOD FOR SIX HUNDRED YEARS!
> 2.4 village [pan:r] |
vorn shout! [med]| BY TEATIME, I WANT IT *TAKEN!*
@cast odo shock, hedda flat, lutz
odo shock [med]| That's a real village. There are *people* in it.
hedda flat [cu]| A hundred and twelve. I've done sketches.
@snd pen
> 3.6 paper | c:mayor smile @230,870 s1.75 pose:palmhip; c:granny smile @530,870 s1.7; c:maud flat @810,870 s2.1; c:baker flat @1080,870 s1.7; c:baker smile @1370,870 s1.7 flip pose:palm2
+ | She'd done a little portrait of everybody who lived there. She'd done the baker twice, because of his nose.
odo horror~ [cu]| I'm class representative. I have to give the *order*. I can't order people to hurt a *baker*.
@music -
> 3.6 village [out:1.3] | p:"WELCOME_BESIEGERS" @800,300 s1 r-2
+ | Then I noticed the banner. I'd thought it would say "Death Before Surrender".
. 1 crickets [cu:odo]
@op
@bg village
@music party
@cast mayor sparkle, odo blank, hedda
mayor sparkle! [cu sparkle]| You're *early!* Come in, come in! No, sorry, *don't* come in. Force of habit. *Besiege* us!
odo flat [cu]| What?
@epi mayor smile | Has been conquered by eleven generations of first years, and has kept all of their coats.
@bg village
@cast mayor smile, odo flat, hedda flat
mayor smile [med]| There's a peg for your swords, my love. We had a nasty scratch on the bandstand last time.
odo think [two]| Aren't you frightened of us?
mayor smile [cu]| Oh, we're *ever* so frightened. Would you like that now, or after the sandwiches?
hedda shock [cu]| After the *sandwiches?*
mayor shout! [med]| VILLAGE! FRIGHTENED, PLEASE!
> 1.8 village | c:pim flat @560,880 s1.75 act:flail; c:derek flat @860,880 s1.75 act:flail; c:granny flat @1160,880 s1.75 act:flail; c:mayor smile @230,890 s1.8 pose:fists2
+ village flat| Aah. Ooh. Help.
# NOT THE CHILDREN
> 1.7 redburst [shake] | c:derek horror @800,890 s2.1 act:flail@0,faint@.62
+ derek horror!| NOT THE *CHILDREN!*
> 2.4 village | c:derek smug @600,890 s1.9 act:bow; c:mayor smile @1040,890 s1.85 flip pose:palm
+ mayor smile| That's our Derek. He does a *voice*.
!! hedda horror | THEY'RE *ENJOYING* IT
@bg village
@music waltz
@cast sere smile, tongs flat
| At the top of the green was the royal box. It was a box, and it was royal.
sere think [cu]| Which ones are the enemy, Tongs?
tongs flat [med]| Both sides, Your Altitude.
sere smile [cu sparkle]| How *nice* that they've got something in common.
@snd shing
> 3.6 spot | p:cup @800,500 s1 > s3.4
+ | And on a cushion, the cup. It was about as big as an egg. I've never wanted anything so much in my life.
@cast odo evil, lutz, hedda
@music chase
odo evil [cu fire]| Right. We're taking it.
> 2.2 village | c:lutz smug @800,890 s1.95 pose:hips@0,flick@.4; p:"RAM" @1130,300 s1.2 r8
+ lutz smug| I'll be the ram.
@snd steps
> 1.8 lines [quake] | c:lutz sparkle @800,360 s2.1 r84 pose:salute; c:odo shout @470,890 s1.55 act:run pose:fists2; c:hedda angry @800,890 s1.5 act:run pose:fists2; c:odo shout @1120,890 s1.5 act:run pose:fists2
+ year shout!| CHAAAARGE!
mayor smile~ [cu]| It's *open*, my love!
# WHOOSH
> 1.4 village | c:odo horror @-100,890 s1.8 > @1800,890 s1.8 act:run e:lin; c:lutz sparkle @-440,890 s1.8 > @1460,890 s1.8 act:run e:lin; c:hedda horror @-780,890 s1.8 > @1120,890 s1.8 act:run e:lin
> 3.4 village | c:odo blank @560,1090 s2.1; c:lutz smile @1030,1090 s2.1 pose:wave; p:pond @800,790 s1; p:duck @800,640 s1.1 act:swim; p:duck @1330,720 s1.5 act:swim
+ | So was the one at the far end. We were in charge of Little Dreading for four seconds. Then we were in a pond.
@bg village
@music sneak
@cast hedda smile, odo sick, lutz
hedda smile [cu]| Let me.
> 3 village | c:hedda smile @440,890 s1.95 pose:hips@0,palm@.4; p:scroll @1060,470 s2 r-4; p:"40_PAGES" @1060,460 s.6 r-4
+ | She had a plan. It was forty pages long, and it had a ribbon round it.
@music -
hedda evil~ [xcu]| *Bandstand.*
# FWOOOM
@snd boom
> 1.2 fire [quake] | p:star @800,450 s1 > s14 r90 e:out
> 1.8 pinkburst | c:mayor sparkle @420,890 s1.75 act:cheer; c:pim sparkle @800,890 s1.75 act:cheer; c:derek sparkle @1180,890 s1.75 act:cheer
+ village sparkle| *Oooooh.*
@snd stamp stamp@.3 stamp@.6
> 2.6 burst | p:"8" @400,440 s.2 > s3 e:back d:0-.15; p:"7" @800,440 s.2 > s3 e:back d:.15-.3; p:"8" @1200,440 s.2 > s3 e:back d:.3-.45
!! hedda horror | EIGHT, SEVEN, EIGHT
@cast mayor smile, hedda blank
mayor smile [two]| Lovely colour, dear. We had a lad once who did the *church*.
. 1.1 glass [xcu:hedda]
@eye maud angry, odo horror
@bg village
@music party
> 3.2 village | p:"1_O'CLOCK" @800,120 s1; c:odo flat @440,890 s1.75 act:look; c:lutz smile @820,890 s1.75 has:sandwich h1.2 pose:hold@0,mouth@.35,hold@.7; c:pim smile @1200,890 s1.7 has:sandwich h1.2 pose:mouth@0,hold@.5
+ | At one o'clock everything stopped, because it was one o'clock. Then they counter-attacked.
@snd rumble
> 2.6 redburst [quake] | c:pim evil @-560,890 s1.75 has:cake h1.5 pose:fistup > @240,890 s1.75 act:run e:out; c:mayor evil @-200,890 s1.8 has:cake h1.5 pose:fistup > @600,890 s1.8 act:run e:out; c:granny evil @160,890 s1.75 has:cake h1.5 pose:fistup > @940,890 s1.75 act:run e:out; c:odo horror @760,890 s1.7 > @1380,890 s1.7 act:run e:out
+ | It was old ladies, mostly. They came over the wall with *cake*.
@cast odo flat, lutz sparkle
> 2 spot | c:pim smile @700,890 s2.1 has:cake h1.8 pose:hand
+ pim soft| You'll have a slice, dear.
odo flat [med]| No, thank you.
@music -
@snd glass
. 1.3 wind [wide]
> 2.8 grey | c:pim cry @740,890 s2.1 has:cake h1.6 pose:hold; p:"..." @1180,300 s2
+ | The bandstand stopped. A baby stopped. Mrs Pim's lip went.
!! odo horror | I'LL HAVE SOME CAKE
@music party
@snd gulp
odo sparkle [cu sparkle]| Oh, that's *light*. How do you get it so...
> 2.8 pinkburst | c:odo sick @800,890 s2 pose:belly act:sway; p:"4_SLICES" @800,90 s.9 r-4
+ | It was four slices before I understood that I couldn't stand up.
odo horror! [two]| Lutz! Cover me!
# CHOMP
> 1.5 burst [shake] | c:lutz grin @800,890 s2.1 has:cake h1.6 pose:mouth act:shake
| He covered me. He ate the cake, and the doily, and the reserves. By half past one he'd changed sides.
> 2.8 village | c:lutz/parish smile @760,890 s2.1 pose:palmhip@0,chest@.5; p:"VOTE" @1200,330 s.8 r8
+ lutz smile| I'm on the *parish council*, Odo. I've got a *vote*.
> 4 village [scroll:-60] | c:griz smile @330,890 s1.6 pose:palm; p:"TOMBOLA" @330,120 s.7; c:odo blank @800,890 s1.85 act:look; c:anselm/pinny smile @1290,890 s1.6 pose:palm2; p:"JAM" @1290,120 s.7
+ | By three o'clock I'd lost two hundred men to the tombola. The rest had been given *jobs*.
@music -
@snd shing
odo evil~ [xcu]| Nobody was guarding the cup.
@music hero
> 1.8 lines | c:odo sparkle @800,890 s2.2 act:run
+ | I put my head down, and I *ran*.
@music -
maud shout! [cu inkburst]| HALT!
> 2.4 village [zoom:1.2] | c:maud angry @800,890 s2.5
@epi maud angry | The last line of defence. The saucepan is load bearing.
@bg village
@cast odo soft, maud angry
@music waltz
odo soft [med]| Maud, I need to get to that lady over there. It's very important. It's *love*.
@music -
maud flat [cu]| That's what they *all* say.
odo think~ [two]| Two crowns.
maud flat [cu]| Four.
odo flat [cu]| Four.
maud smug [cu]| And your *boots*.
@snd coin coin@.2
> 1.6 village | c:odo soft @500,890 s1.9 pose:hand; c:maud smug @1080,890 s2.4 pose:give; p:coin @690,520 s1 > @960,600 s1 ~160; p:shoe @690,560 s.8 > @960,640 s.8 ~110 d:.35-1
@music chase
# THWAP
> 1.4 redburst [shake] | c:odo horror @560,560 s1.9 > @400,600 s1.9 r-62 act:fall e:out; c:maud evil @1060,890 s2.6 act:throw flip d:0-1
| I paid. I took off my boots. Then she stabbed me. She's the best negotiator I have ever met.
maud evil! [cu fire]| STAY *DOWN*.
@music hero
@snd cheer
> 2 burst | c:mayor sparkle @400,890 s1.75 act:cheer; c:maud grin @800,890 s2.4 act:cheer; c:griz laugh @1210,890 s1.65 act:cheer
+ mayor sparkle!| SIX HUNDRED AND *ONE YEARS!*
@cast vorn cry, maud smug
vorn cry! [cu rain]| BEATEN! BY A *CHILD!* IN A *HAT!*
vorn shout! [med]| WHAT ARE YOU DOING IN TWELVE YEARS' TIME, YOUNG LADY?
maud smug [cu]| Depends what you're *paying*.
@music waltz
> 3.8 village | c:tongs flat @560,890 s1.9 pose:hand; p:cup @830,330 s1 > @1010,430 s1 e:io d:.25-.7; c:maud grin @1060,890 s2.4 flip act:reach
+ | So Maud got the cup. Lord Tongs lowered it into her saucepan. I watched it go past from the ground.
@cast sere smile, odo sparkle, tongs flat
sere sparkle! [cu]| Oh, look! It's Mr *Kettle!*
!! odo sparkle | SHE REMEMBERED ME
sere think [med]| Whatever are you doing down there?
odo sparkle [cu]| ...Checking the drains.
sere soft [cu sparkle]| So *thorough*.
@music -
@snd whine
> 3 spot | p:glove @800,120 s1 r-20 > @800,620 s1.3 r60 e:in
+ | And then she dropped her *glove*.
. 1.1 gasp [wide]
> 5 sunset | c:odo sparkle @360,880 s1.9 act:kneel@0,reach@.5; p:glove @1160,760 s1.2 r40
+ | In the old songs, when a lady drops her glove, the bravest man there picks it up.
+ | And then there are about nine verses.
@music hero
> 1.7 lines | c:odo shout @260,720 s1.9 r62 > @740,600 s2.1 r84 act:fly e:out; p:glove @1330,560 s1.5 act:shake
+ | I dived. I had my hand out. I had it *there*.
@music -
# CLINK
> 1.5 white [zoom:1.3] | p:glove @820,620 s1.4 r20; p:tongs @820,300 s1.5
tongs flat [cu]| Thank you. That will be *all*.
. .9 [cu:odo gray]
> 2.6 burst [shake] | c:odo horror @440,680 s1.9 r70 > @640,640 s2 r82 act:fly e:out; p:tongs @1080,430 s1.5 r-30; p:glove @1200,690 s1 r10
+ | But I'd been going very fast. I took hold of the only thing there was.
@snd shing
!! odo sparkle | I TOUCHED THE TONGS
@trans fade
@bg village
@tone dusk
@music waltz
@cast odo sparkle, hedda flat, lutz smile
odo sparkle [med sparkle]| Those tongs were holding her glove. I was holding the tongs. *So*.
hedda flat [cu]| Don't.
odo sparkle [cu sparkle]| So we've held *hands*. At a distance of two feet. In *brass*.
hedda blank [med]| I got an *eight* for my bandstand, and *you're* the one who's happy.
@snd clink
@cast crake flat, odo sparkle
crake flat [med]| Defeated by a child, a sponge, and a raffle. *Regrettable*, Mr Kessling.
crake [cu]| I'd have thought you would run out.
@tone -
`,
next: `
@music night
> 2.4 field0 | c:odo sparkle @560,870 s1.6; c:griz grin @1000,870 s1.7
+ griz grin!| Next time! Her window's three thousand feet up!
> 2.6 field0 | p:treb @800,520 s1.05
+ odo think| I have met somebody. Her name is *Margaret*.
> 2 up | c:odo/barrel horror @300,900 s1.6 > @1300,200 s1 r600 act:fall
+ odo horror!| MARGARET, *NO!*
@card Episode 6: Three Thousand Feet | Do not stand in the spoon.
` });

EPISODES.push({ n: 6, voice: 1, title: 'Three Thousand Feet', about: "Her window is three thousand feet up. His friends have three ideas, and one of them is called Margaret.",
thumb: 'balcony | sere smile @1080,430 s1.35; c:odo/barrel sparkle @440,890 s2.05 pose:clasp; p:cake @190,330 s.8 r-20',
edbg: 'up', credits: [['Margaret', 'Herself, 319 years old'], ['Wasp', 'Uncredited'], ['Lift', 'Behind the kitchens']],
script: `
@bg roof
@music night
@cast odo flat, griz grin, anselm smile, lutz
| I'd tried writing to her. I'd tried war. There was only one thing left, and that was to go up there and say it.
> 3.4 up [pan:u] | p:celestaran @800,330 s1; c:odo flat @800,880 s.75 pose:hips
+ odo flat| It's three thousand feet. *Straight up*. How does anybody ever get to her?
griz grin! [cu]| We've had three ideas!
odo flat [two]| Go on.
griz shout! [cu lines]| LADDER!
@snd creak creak@.6
> 3 field0 [pan:u] | p:ladder @800,500 s1.1 r3 > r-4; c:odo horror @815,470 s.95 > @775,470 s.95 act:climb e:lin; c:lutz smile @800,895 s1.12 pose:up2
+ | We'd borrowed every ladder in the school, and tied them together.
@snd whine
> 1.7 spot | c:lutz smile @760,890 s2.05 pose:up2@0,wave@.45; p:wasp @1500,100 s1 > @1010,420 s1.3 act:flap d:0-.5
+ lutz smile| Oh, hello.
# CRRRASH
> 1.2 redburst [quake wy:54] | p:ladder @560,450 s.9 r40 act:shake; p:ladder @1040,450 s.9 r-50 act:shake; c:odo horror @800,200 s1.9 r130 > @800,560 s1.9 r220 act:fall e:in
@op
@bg field0
@music night
@cast odo sick, lutz, griz grin, anselm smile
| We got up to about forty feet. Lutz was the bottom.
anselm smile [med]| Then it's a serenade. Music rises, my son. It's a *gas*.
odo soft [cu]| I'm going to sing from the *heart*.
griz smug~ [two]| That's where it usually goes wrong.
@music -
@snd bell
> 2.4 field0 [zoom:1.3] | c:odo soft @800,890 s1.8 pose:front@0,hug@.35,spread@.7
odo shout! [cu sparkle]| OH, PRINCESS! OH, PRINCESS! YOU'RE EVER SO *HIGH!*
odo shout! [cu sparkle]| I'D SEND YOU A CAKE UP, BUT CAKE CANNOT *FLY!*
@snd gasp
> 1.6 inkburst | c:hedda angry @800,890 s2 pose:fists2
+ hedda angry!| Some of us are trying to *hate* you in *peace!*
> 3 sunset | anselm shout @480,440 s1.25 pose:up2; griz shout @1130,440 s1.25 pose:spread flip
+ anselm shout!| O PLIM, WHO ART SHALLOW! O PLIM, WHO ART *WET!*
@cast lutz sparkle, odo flat
> 1.8 spot | c:lutz sparkle @800,890 s2.05 has:lute h1.7 pose:lute act:nod
+ lutz sparkle| What does *this* end do?
@snd twang
# TWANNNG
> 1.1 burst [quake] | p:lute @800,470 s3.4 act:shake
@snd creak
. 1.5 crickets [wide]
| High up in the dark, a window opened. It wasn't hers. It was the one right behind us.
> 2.2 night | crake flat @800,450 s1.5
+ crake flat| No.
@snd hit
# CLICK
> .8 void |
| We felt that we'd had a fair hearing.
@cast griz grin, odo flat, anselm smile, lutz
@music sneak
griz smug [med]| So if you can't send up the *song*...
anselm smile [cu]| ...send up the *singer*.
> 2.2 gloom | c:odo flat @800,890 s2.1 act:look
@snd flap
> 2.6 field0 [zoom:1.2] | p:cloud @1100,650 s1.9; c:odo think @330,890 s1.7 pose:chin; c:griz grin @640,890 s1.55 pose:tada
+ | There was something in the long grass, under a sheet. It was about the size of a barn.
@music hero
> 3.2 field0 [pan:u] | p:treb @660,500 s1.08; c:griz shout @1330,890 s1.55 flip pose:tada@0,spread@.55
+ griz shout!| ODO, THIS IS *MARGARET!* MARGARET, THIS IS ODO!
@bg field
@cast odo sparkle, griz grin, lutz sparkle, anselm smile
odo sparkle [cu sparkle]| She's *beautiful*. Does she still work?
griz grin [med]| We tested her on a cow! It was *fine!* It's a sort of *legend* now!
@music waltz
lutz think [two]| There's something carved on the back. "For HER. Wish me luck."
odo soft [cu sparkle]| Oh, that's *lovely*. Somebody else did this. For *love*.
@cast odo soft, hedda shock, lutz
hedda shock [cu]| What's the *date* on it?
lutz think [med]| "The ninth of Mudmonth". Three hundred and nineteen years ago.
@music -
@snd dun
. 1.2 [xcu:hedda horror]
hedda horror [cu gloom]| That's the day the *war* started.
odo think [med]| What a funny coinci...
!! hedda horror, lutz horror, griz horror | THAT'S WHAT STARTED THE WAR
> 3.4 fire [sepia] | p:treb @420,560 s.7 r-4; c:derek/barrel sparkle @760,520 s1 > @1500,160 s.7 r600 act:fall e:lin; p:celestara @1290,300 s.6
+ hedda shout!| A man from Veyrholt got fired through a princess's *WINDOW!*
> 2.6 redburst [quake] | p:cannon @400,560 s1.6 act:shake; p:cannon @1200,560 s1.6 flip act:shake; p:"19_YEARS" @800,260 s1.3 r-4
+ hedda shout!| It took nineteen *years!* That's what the *BANQUET'S* for!
. 1.5 wind [cu:odo]
| I thought about that. I want you to know that I did think about it.
odo think [cu]| But did he *get* there?
. 1 [cu:hedda flat]
@music hero
odo sparkle [cu sparkle]| He *did* get there.
@eye odo/barrel sparkle, hedda horror
@music party
> 1.8 field0 | p:treb @800,520 s1.05; c:odo/barrel sparkle @330,820 s1.15 act:sit pose:clasp
+ | I was in the spoon before she'd finished saying "Kessling".
@snd creak roll@.4
> 1.5 redburst | c:griz grin @540,890 s1.7 pose:pointup2; c:lutz sparkle @1070,890 s1.85 act:cheer
+ griz grin!| Three! Two!
@snd twang whoosh@.2
# SPROING
> 1.4 field0 [shake wy:54] | p:treb @400,600 s.9 act:fire d:.05-1; c:odo/barrel horror @250,620 s.9 > @900,300 s.9 r400 > @1900,-300 s.7 r900 d:.15-1 act:fall e:lin
> 2.6 up | p:celestara @800,700 s.8; c:odo/barrel horror @-100,260 s1.5 > @1700,220 s1.5 r700 act:fall e:lin ~90; p:duck @1180,170 s.9 > @1210,90 s.9 act:float d:.4-.7
+ | The first time, I missed the whole academy. I went over the top. I passed a duck. The duck moved over.
@snd splash
> 1 field0 | c:odo/barrel sick @800,1160 s1.9 pose:shrug; p:pond @800,810 s1; p:"SPLOOSH" @800,250 s1.7 r-6
@snd twang whoosh@.2
> 1.1 field0 [shake] | p:treb @400,600 s.9 act:fire d:.05-1; c:odo/barrel shout @250,620 s.9 > @1900,-200 s.6 r900 d:.15-1 act:fall e:lin
# CRASH
> .9 inkburst [quake] | c:odo/barrel horror @800,500 s2.2 r150 act:fall
> 2.2 rain | phil horror @800,390 s1.3 pose:cheeks; p:tub @800,800 s1.35; p:duck @1240,600 s1.2 act:swim; p:bubble @420,440 s2 act:float; p:bubble @560,260 s1.4 act:float; p:bubble @1130,300 s1.2 act:float
+ phil horror!| I'M IN THE *BATH!*
> 2.8 rain | c:odo/barrel smile @420,890 s1.9 pose:wave@0,shrug@.5; phil horror @1120,400 s1 pose:temple; p:tub @1120,740 s1.05; p:bubble @800,200 s1.6 act:float
+ | It was the wrong window. I said that I was sorry, and that it was a very nice bathroom.
@snd twang whoosh@.2
> 1 field0 [shake] | p:treb @400,600 s.9 act:fire d:.05-1; c:odo/barrel sparkle @250,620 s.9 > @1900,-200 s.6 r900 d:.15-1 act:fall e:lin
@music -
> 2.4 up [zoom:1.2] | c:odo/barrel sparkle @200,1100 s1.4 > @800,460 s2.1 r10 act:fly e:out
# KA-SMASH
> 1 redburst [quake] | p:cake @500,400 s1.6 r-40; p:tea @1100,370 s1.8 r60; p:cake @1200,640 s1.2 r120; p:tea @360,660 s1.6 r-100
@trans white
@bg balcony
@music awe
@cast odo/barrel blank, sere smile
> 3.4 balcony | p:table @600,790 s.75 r3; c:odo/barrel blank @600,850 s1.75 act:sit pose:front; p:cake @530,665 s.5; p:cake @680,665 s.5; c:sere smile @1150,890 s1.95 pose:front@0,chest@.55
+ | I'd come down on a tea table. I had a small cake on each knee.
sere smile [cu sparkle]| Mr Kettleby. You *did* say you'd proceed.
@music waltz
| There weren't any tongs. There was only her, and the moon, and me, and nobody had told her not to look.
odo sparkle [cu sparkle]| I was... I've come to say...
> 2.8 spot | p:palm0 @800,470 s1.5
+ | I was ready this time. I'd written it on my hand. There was icing on it.
sere think [med]| It's that one, there. It goes *plip*.
@snd plip
# plip
. 1.2 [cu:odo]
odo soft [cu]| Princess. I didn't come about the gutter. I came because, from the first moment that I saw your...
@snd plip
# plip
. .8 [two:odo]
sere soft [cu]| *There.* Did you hear it?
. 1.2 [xcu:odo]
odo soft [cu]| ...Yes. I heard it. I'll just get my tools.
@music sneak
> 3.6 night | c:odo/barrel think @500,890 s1.95 act:reach; p:leaf @860,300 s1 > @1300,900 s1 r300 e:in; p:ball @860,320 s1.4 > @1150,900 s1.4 e:in d:.2-.9; p:owl @960,440 s1.8 act:shake
+ | I haven't got any tools. I put my arm in. There were leaves, and a tennis ball, and quite a surprised owl.
> 2.4 balcony | p:sock @1010,440 s1.7; c:odo/barrel smile @520,890 s1.9 act:reach@0,-@.55 pose:thumb
+ | I stopped the leak with my last sock. It's still up there.
@music waltz
@cast odo/barrel soft, sere think
sere think [med]| Mr Kettleby. You're from *below*. What's it like? The *ground?*
odo think [cu]| It's just sort of... there. You don't have to do anything.
odo soft [cu]| You fall over, and it catches you.
sere shock [cu]| How *forward* of it.
| It was the longest conversation we'd ever had. There were sixty-one words. Nine of them were "gutter".
sere soft [cu]| Do you know, nobody up here ever comes when they say they will.
sere smile [cu sparkle]| And you said you'd come, and here you are. In a *barrel*.
odo sparkle [cu sparkle]| I'd come up here every *night*.
sere sparkle! [med]| *Would* you? There are forty-two of them.
odo think [cu]| Forty-two of what?
sere smile [cu]| Gutters.
!! odo sparkle | FORTY-TWO EVENINGS
@music -
tongs flat~ [two]| YOUR ALTITUDE? IS THERE SOMEBODY ON THE *CARPET?*
sere shock [med]| Oh dear. How did you get up here, Mr Kettleby?
. .8 [cu:odo flat]
odo flat [cu]| ...Quickly.
@snd whoosh
> 2 balcony | c:sere think @420,890 s1.9 pose:chest@0,wave@.5; c:odo/barrel smug @980,570 s1.8 > @1560,1500 s1.8 r300 ~460 act:bow@0,fall@.45 d:.45-1 e:in
@music awe
> 4.6 up [scroll:0] | c:odo/barrel sparkle @800,300 s1.9 r172 > @800,560 s2 r188 act:fall; p:cloud @300,1100 s1 > @300,-200 e:lin; p:cloud @1300,1300 s1.2 > @1300,-150 e:lin
+ | It takes fourteen seconds to fall three thousand feet. I thought about her for twelve of them.
@music -
# SPLOOOSH
@snd splash
> 1.1 rain [quake] | p:drop @500,900 s1 > @300,200 s2 r-30 e:out; p:drop @1100,900 s1 > @1300,200 s2 r30 e:out; p:drop @800,900 s1 > @800,100 s2.4 e:out
@bg gate0
@music night
@cast odo/barrel sick, hedda flat, lutz
> 2.6 gate0 | c:odo/barrel sick @600,890 s1.9 act:sway pose:cross; c:hedda flat @1080,890 s1.85 has:towel h1.2 pose:wipe
+ | I came down in the moat. Hedda was standing there with a towel. She was using it herself.
hedda flat [cu]| There's a lift.
odo blank [cu]| What?
hedda flat [med]| Behind the kitchens. It goes up twice a day. How did you *think* they got their milk?
@snd bell
!! odo blank, lutz blank | THERE'S A LIFT
odo shout! [med]| You let them put me in a *TREBUCHET!*
hedda smile [cu sparkle]| Yes.
| It was the first time I'd seen her smile about something that wasn't on fire.
@music waltz
> 4.6 sunset | c:odo smile @40,870 s1.85 has:bucket pose:loose > @1330,870 s1.85 act:walk e:lin; p:"41_GUTTERS" @1060,200 s.9 r-4
+ | So after that, I took the lift. I went up nineteen times that term, with a bucket.
+ | I saw her twice, and once was mostly her hat.
> 2.4 sparkle | c:odo sparkle @800,890 s2.05 act:dance
+ | It was the best month of my life.
`,
next: `
@music waltz
> 2.6 garden | phil flat @800,440 s1.4
+ phil flat| Next time. Elves *only*.
> 2.6 burst | c:odo/elf blank @560,860 s2.1; c:lutz/elf sparkle @1060,860 s2.1
+ odo blank| They're *pastry*.
@snd honk
> 2 redburst [quake] | p:swan @400,560 s1.8 act:flap; p:swan @800,480 s2 act:flap; p:swan @1220,560 s1.8 act:flap
+ odo horror| What did he say about *birds?*
@card Episode 7: Two Elves | Contains gravy.
` });

EPISODES.push({ n: 7, voice: 1, title: 'Two Elves', about: "The princess is choosing who will dance with her at midnight. The party is for Elves only, so Odo and Lutz go to see a man about some ears.",
thumb: 'garden | odo/elf blank @520,430 s1.45; lutz/elf smug @1090,430 s1.45; p:swan @800,790 s1.1',
edbg: 'garden', credits: [['Ears', 'Grubb. Shortcrust, puff.'], ['Swans', 'Eleven'], ['Swans who had to lie down', 'One']],
script: `
@bg cellar
@music sad
@cast odo cry, lutz, griz, anselm soft
odo cry! [cu rain]| It's *OVER!*
griz think [two]| What's up with *him?*
lutz neutral [med]| The Princess is having a garden party. It's where she picks who gets to dance with her at the banquet.
anselm soft [med]| Then *go*, my son.
@snd stamp
> 3 paper | p:letter @800,540 s3; p:"ELVES_AND_LUNARI_ONLY" @800,170 s.66 r-2; p:"NO_TRADESMEN" @800,300 s.7 r1
+ odo cry| "No *tradesmen*."
griz grin! [cu]| So you go as an *ELF!*
odo flat [med]| I don't look anything like an Elf.
anselm think [two]| What does an Elf look like?
odo soft [cu sparkle]| Tall. Golden. Beautiful. And completely *empty*.
@music -
@snd shing
. 1 [wide]
> 1.2 spot | c:odo flat @330,890 s1.8 pose:chin; c:lutz smile @800,890 s1.95 pose:hips@0,scratch@.5; c:griz smug @1290,890 s1.6 flip pose:cross
lutz smile [cu]| What? Have I got something on my face?
hedda flat~ [xcu]| No. That's just *it*.
griz grin! [cu burst]| All you need is the *EARS!*
@op
@bg bazaar2
@music bazaar
@cast odo think, grubb grin, lutz sparkle
> 2.4 bazaar2 [zoom:1.2] | c:odo flat @330,890 s1.7; c:grubb grin @800,890 s1.95 pose:spread@0,palm2@.5; c:lutz sparkle @1270,890 s1.7 flip pose:clasp
+ | So we went to a specialist.
grubb grin [med]| Ears? I can do ears. Four ears. Shortcrust, or *puff?*
odo think [two]| Which one's more realistic?
grubb think [cu]| Puff's got the *volume*. But you'll shed.
@snd stamp stamp@.3 stamp@.6
> 1.8 fire | p:ear @500,450 s1.6 act:shake; p:ear @1100,450 s1.6 act:shake; p:"BAKE" @800,200 s1.4 r-5
@snd bell
@wear odo elf
@wear lutz elf
!! odo/elf blank, lutz/elf sparkle | PASTRY
@bg bazaar2
@cast odo/elf blank, grubb smile, lutz/elf sparkle
odo flat [cu]| They're *warm*.
lutz sparkle [cu]| Mine's got *gravy* in!
@music -
grubb flat [cu]| Don't get them wet. Don't stand near a *bird*.
@snd dun
> 1.2 spot | p:swan @800,480 s2.2; p:"?" @1080,200 s1
grubb think [med]| And for goodness' sake, don't let him get *hungry*.
. 1 [cu:lutz smile]
@music waltz
> 3 garden [pan:r] | c:odo/elf flat @40,890 s1.8 has:bucket pose:loose > @700,890 s1.8 act:walk e:lin; c:lutz/elf smug @360,890 s1.8 > @1040,890 s1.8 act:walk e:lin
+ | We went up in the lift, behind the milk.
@bg garden
@cast phil flat, odo/elf blank, lutz/elf smug
phil flat [cu]| Name?
odo think [med]| Odo... lindir. Of the, er. Woods.
phil think [two]| *Which* woods?
lutz smug [cu]| *All* of them.
phil flat [med]| And you?
lutz smug [cu sparkle]| Lutziel. Of the *other* woods.
@music -
> 2.8 inkburst [zoom:1.25] | phil think @1060,430 s1.5 > @950,430 s1.65 flip pose:chin d:0-.5; odo/elf horror @420,450 s1.35 pose:limp; p:drop @610,430 s1 > @620,860 s1 e:in d:.3-1
+ | He leaned in. I felt a bead of butter go down my neck.
phil think [cu]| You smell of...
odo horror~ [cu]| It's a *perfume*.
. 1 [xcu:phil]
@music waltz
phil sparkle! [cu sparkle]| It's *MARVELLOUS!*
@cast ione smile, odo/elf shock
ione smile [med]| Good afternoon, Mr Kessling. Is that *shortcrust?*
odo horror~ [cu]| *Please.*
ione smile [cu]| I haven't seen a thing. You've got a pea behind your ear.
odo think [two]| Where?
ione soft [cu]| *In* your ear.
> 4 garden [zoom:1.3] | c:phil flat @180,890 s1.5 has:tea pose:hold; c:ione smile @440,890 s1.5 pose:chest; c:phil smug @1160,890 s1.5 flip pose:cross; c:ione smile @1420,890 s1.5 flip has:tea:0 pose:hold; c:odo/elf flat @800,890 s1.85 act:look
+ | Eleven tables of Elves between me and her. All I had to do was have tea, and not melt.
@music sneak
> 1.2 paper | p:tea @500,500 s2.4; p:tea @1100,500 s2.4 flip; p:"SIP" @800,200 s1
> 1.2 sparkle | phil smug @440,450 s1.2 has:tea h1.3 pose:show@0,mouth@.55; odo/elf smug @1130,450 s1.2 flip has:tea:0 h1.3 pose:show@0,mouth@.55; p:"WEATHER" @800,90 s.7 r-3
+ phil smug| Such weather.
> 1.6 sparkle | phil smug @440,450 s1.2 has:tea h1.3 pose:mouth@0,show@.4; odo/elf smug @1130,450 s1.2 flip has:tea:0 h1.3 pose:show@0,mouth@.75
+ odo smug| Rather *below* us.
> 1.4 spot | c:lutz/elf smile @740,890 s2.05 pose:belly act:sway; p:cake @1130,680 s1.3
+ lutz smile~| I'm so hungry.
@snd plip
# PLOP
> 1.6 pinkburst | p:ear @800,-100 s1.2 > @800,520 s1.4 r200 e:in d:0-.4; p:tea @800,660 s4
@wear odo elf1
@music -
!! odo/elf1 horror | MY EAR
. 1.4 wind [wide]
> 2.4 garden | phil think @800,430 s1.4 has:ear h1.05 pose:show@0,palm@.6
+ | It floated. Phil picked it up, and turned it over...
@snd gulp
# CHOMP
> 1.2 inkburst [wy:62] | phil think @800,430 s1.6 has:ear h1.1 pose:mouth
. 1.3 crickets [cu:odo horror]
@snd harp
phil sparkle! [cu pinkburst]| What *IS* this?
@music waltz
> 4.2 garden | c:phil sparkle @300,890 s1.75 pose:cheeks; c:ione smile @650,890 s1.7 pose:clasp; c:phil sparkle @980,890 s1.75 act:sway pose:flick; c:phil flat @1320,890 s1.75 pose:cross
+ | By the end of the hour, half of the garden had folded one ear down. It was considered *daring*.
@eye odo/elf1 horror, phil sparkle
@bg garden
@music waltz
@cast sere soft, odo/elf1 sparkle
> 2 sparkle | sere smile @800,900 s1.4 > @800,440 s1.4 e:out pose:clasp
sere smile [med]| I don't think I know you.
odo sparkle [cu sparkle]| Odolindir. Of the Woods.
sere think [cu]| It's funny. You put me in mind of somebody. He's a man who comes about the *gutters*.
@snd doki
!! odo/elf1 shock | ME
sere soft [cu]| He's not very good at it. But he always *comes*.
sere soft [cu sparkle]| I've got quite used to it. I find that I listen for the *crash*.
. 1.2 [cu:odo soft]
| It was the nicest thing that anybody had ever said about me. And she'd said it to somebody else.
odo soft~ [med]| Is he... *handsome?* This man?
sere think [cu]| I've never looked. He's a *tradesman*.
@snd glass
> 1.4 grey | c:odo/elf1 blank @800,890 s2.1
odo flat [med]| I could take him in a fight. I could take him *easily*.
sere shock! [cu]| Oh, please don't hurt him! Who'd do the *gutters?*
> 4 redburst | odo/elf1 angry @430,450 s1.35 pose:fists2@0,sidef@.55; odo/barrel angry @1170,450 s1.35 flip pose:cross@0,sidef@.65; p:"VS" @800,420 s1.6 r-6
+ | So I had a rival. It was me. And he was *winning*.
@music -
@snd bell
@cast tongs flat, sere think, odo/elf1 shock
tongs flat [med]| Your Altitude. The dance card.
> 3.4 spot | p:card @800,450 s3
+ | It was a small gold card, with one line on it. The whole garden stopped chewing.
sere think [med]| It goes to whoever's got the finest ears. It's the *law*, you see.
@snd roll
> 1.2 lines | c:phil smug @530,890 s1.9 pose:hips@0,flick@.3; c:phil smug @1070,890 s1.9 flip pose:hips@0,flick@.5
. 1.4 [xcu:sere]
@music awe
sere soft [cu sparkle]| They're so... *golden*.
@snd harp pen@.5
> 2.8 sparkle | p:card2 @800,450 s3.2 r-3
+ sere smile| "Odolindir. Of the Woods."
!! odo/elf1 sparkle | MIDNIGHT
@music -
@snd crash
griz laugh! [wide]| EVENING! WE'RE *ELVES!*
@music chase
> 2 burst | griz/elf grin @480,440 s1.3 pose:spread; anselm/elf smile @1150,440 s1.3 flip pose:tada
!! odo/elf1 horror | NO YOU'RE NOT
@cast griz/elf grin, phil flat, anselm/elf smile, odo/elf1 horror
griz grin! [cu]| GRIZZALIEL! OF THE *BIG* WOODS! Is that a *buffet?*
phil think~ [med]| That Elf has got a *beard*.
anselm smile [cu]| I'm carrying it for a friend.
@music -
[react:odo:flat]| And I thought: well, at least it can't get any worse.
@snd honk@.2
# HONK
. 1.2 [wide]
@cast odo/elf1 blank, lutz/elf blank
lutz blank~ [cu]| Odo. What did he say about *birds?*
@snd rumble honk@.5
> 2.4 gloom [quake] | p:swan @800,560 s1 > @800,480 s2.6; p:swan @400,600 s.8 > @330,560 s2; p:swan @1200,600 s.8 > @1280,560 s2; p:swan @600,640 s.6 > @560,700 s1.6; p:swan @1000,640 s.6 > @1050,710 s1.6
+ swans| HONK. HONK. HONK.
!! odo/elf1 horror, lutz/elf horror | THEY CAN SMELL THE PASTRY
@music chase
griz shout! [cu lines]| APPLIED RETREAT! *GO GO GO!*
@snd honk honk@.6 honk@1.2
> 2.6 garden [quake] | p:swan @-900,640 s1.4 > @1000,600 s1.4 act:flap e:lin; c:odo/elf1 horror @360,890 s1.8 > @2160,890 s1.8 act:run e:lin; c:lutz/elf horror @90,890 s1.8 > @1900,890 s1.8 act:run e:lin; c:griz/elf laugh @-220,890 s1.6 > @1600,890 s1.6 act:run e:lin; p:swan @-1100,820 s1.5 > @800,780 s1.5 act:flap e:lin; p:swan @-1300,500 s1.2 > @600,460 s1.2 act:flap e:lin
# CHOMP
> 1.1 redburst [quake wy:56] | c:lutz/elf horror @800,890 s2.1 act:flail; p:swan @400,330 s1.6 > @460,310 s1.6 act:flap; p:swan @1200,330 s1.6 > @1150,310 s1.6 flip act:flap; p:ear @690,230 s.8 r40 > @300,-60 s.8 r400 d:.3-1; p:ear @910,230 s.8 r-60 > @1360,-60 s.8 r-400 d:.4-1
@wear odo -
@wear lutz -
@music -
@snd flap
> 2.6 garden | c:odo blank @620,890 s1.85 pose:limp@0,ears@.55; c:lutz blank @980,890 s1.85 pose:limp@0,ears@.65; p:leaf @500,-60 s.6 > @620,960 r300 e:lin
+ | It was over in seconds. It was *surgical*. And then everybody looked at the sides of our heads.
@cast phil shock, ione smile, odo blank
phil shock [cu]| Their ears...
elves shock~ [cu:phil]| Their *EARS*...
@snd dun
!! phil horror | THEY'RE *ROUND*
@music chase
> 3.4 chase | c:lutz horror @1290,890 s1.75 act:run; c:odo horror @1030,890 s1.75 act:run; c:griz laugh @730,890 s1.55 act:run; c:anselm smile @430,890 s1.55 act:run; p:swan @130,700 s1.3 act:flap; p:"LIFT:_6_PERSONS" @800,110 s.7
+ | We got to the lift. It holds six. There were fifteen of us, if you count the swans.
@trans fade
@bg gate
@music sneak
@cast crake flat, odo sick, lutz, hedda flat
crake flat [med]| Impersonation. A stampede. Two sorts of pastry. And one of the swans has had to lie *down*.
@snd clink
crake flat [cu]| *Unpleasant*, Mr Kessling. You're coming on.
!! hedda horror | HE GOT AN UNPLEASANT
@music -
> 4.4 gloom | c:hedda blank @560,890 s2 pose:limp@0,hug@.5; p:ash @1130,360 s1
+ | She'd had an "Unpleasant" since the first day. She'd thought it was lonely there.
@music waltz
odo think [cu]| But she didn't cross it out.
lutz think [two]| Who didn't cross out what?
> 2.8 sparkle | c:odo sparkle @360,890 s1.9 act:dance; p:card2 @980,420 s2.4 act:float
+ odo sparkle| The *card*. She's still got a dance with me. Midnight, at the banquet.
hedda flat [cu]| She's got a dance with an *Elf*.
odo sparkle [cu sparkle]| Then she'll *get* one.
`,
next: `
@music night
> 2.6 roof | p:moon @800,300 s.8; p:bowl @800,700 s1.4
+ hedda smile| Next time. There is one rule. *One*.
> 2.2 gloom | lutz smile @800,450 s1.6
+ lutz smile| I washed them! Specially!
> 2 void [gray] | crake flat @800,440 s1.6
@card Episode 8: The Toast | You know what is coming.
` });

EPISODES.push({ n: 8, voice: 1, title: 'The Toast', about: "The last night of term. Three moons, two academies, one bowl of punch, and one rule.",
thumb: 'roof | hedda horror @800,450 s1.7; p:"DO_NOT" @330,240 s1 r-8; p:bowl @1300,700 s1.2',
edbg: 'roof2', credits: [['The third moon', 'Herself'], ['Napkins', 'Hedda Brandt'], ['Napkin that did it', 'Swan, eleventh from the left'], ['Punch', 'Do not ask']],
script: `
@bg cellar
@music sneak
> 2.6 fire | p:ear @560,480 s2 act:pulse; p:ear @1040,480 s2 flip act:pulse
+ | The last night of term. They'd been in the oven until ten minutes ago.
@cast odo sparkle, lutz neutral
odo sparkle [med]| Two ears. Shortcrust. She'll be there at midnight, and so will Odolindir.
lutz think [cu]| They smell *amazing*.
odo flat [two]| Don't.
lutz soft [cu]| I'm only *saying*.
. 1.1 [xcu:lutz]
@music awe
> 3.2 night [pan:u] | p:pinkmoon @330,260 s.5; p:bluemoon @1270,230 s.7; p:moon @800,420 s1.1
+ | Three moons. The Concord Banquet. Three hundred years of not doing it again.
@music -
@snd clink
> 2.4 void [zoom:1.12] | p:bowl @800,520 s2
+ | By one minute past twelve, there'd be two.
@op
@bg roof
@music night
@cast hedda smile
| Hedda had done all hundred and twelve steps. There were lanterns. There were place cards. The napkins were folded into *swans*.
@snd shing
> 2.6 spot | p:skull @800,480 s2.2 > s2.4
+ | The Headmaster's was folded into a skull, so that he'd feel at home.
@cast odo smile, hedda sparkle, lutz smile
hedda sparkle [cu sparkle]| It's perfect. It's actually *perfect*.
hedda flat [med]| You two. *Hands.*
@snd pen
> 4 paper | p:palm @520,480 s1.9 r-6 > r-3; p:palm @1090,480 s1.9 r5 > r3
+ | She wrote it on the backs of our hands, in ink. The rest of it said BEFORE MIDNIGHT.
hedda flat [cu]| That is the only rule. I've made it as small as I could. Can you hold *one rule?*
odo smile [med]| Of course.
lutz smile [cu]| Of course.
@snd dun
. 1.4 [xcu:hedda think]
hedda think [two:odo]| Kessling. Your pocket's steaming.
odo soft~ [cu]| They're for midnight.
hedda think [med]| So you'll have a dance, as an Elf who isn't real. And *then* what?
@music waltz
odo sparkle [cu sparkle]| And then I'm going to ask for her hand.
@music -
!! hedda shock, lutz shock | HER HAND
hedda flat [med]| As the *plumber*, or as the *pastry?*
odo think [cu]| I thought I'd see how it went.
@snd wind bell@.6
. 1.6 [wide]
| Then the wind changed, and everybody looked up.
@music awe
# WHOOOOM
> 4.6 night [quake] | p:celestara @800,-300 s1.5 > @800,330 s1.5 e:out
+ | Celestara came down out of the dark like a wedding cake that had been told it was special.
@bg roof
@cast phil smug, ione smile, lutz grin
phil smug [med]| Good evening. We passed over your Midnight Bazaar on the way down. Someone threw a *shoe*.
lutz soft [cu]| That's how they say hello.
phil think [two]| Can anybody else smell *pastry?*
ione smile [cu]| Do hold on to something, everyone. She's wearing the *evening* one.
@music awe
@splash sere/ball soft | Princess Serelune | And she'd come as the sunrise
@music waltz
@cast sere/ball smile, tongs flat, odo sparkle
sere smile [med]| Good evening, Mr Kettle! What a clean roof. Are you here about the drains?
odo sparkle [cu sparkle]| In a *way*.
sere think [cu]| I'm looking for Odolindir. He's got my midnight dance. He's an Elf. He's rather... *golden*.
odo sparkle [med]| He'll be here, Your Altitude. I'd bet my *life* on it.
sere soft [cu sparkle]| How *kind* you are.
@cast lutz think, ione smile, hedda smile
@music night
lutz think [med]| So you're Lunari. You're descended from the third moon.
ione smile [cu]| Solari. She's my grandmother.
lutz think [two]| Like, *spiritually?*
ione smile [cu]| Like, on my mother's side.
> 3.6 night | p:moon @1050,360 s1 > @900,340 s1.05; p:bowl @900,1100 s1.4 > @900,740 s1.5 e:out; ione soft @270,470 s1.1 pose:palm@0,chest@.6 face:.6
+ ione soft| We set the bowl where her reflection falls, and then she's *here*.
+ ione soft| At midnight she goes home, and then we all drink.
hedda smile [med]| And nobody touches the bowl before that. I've told *everyone*.
@music party
@cast griz grin, anselm smile, lutz sparkle, odo smile
griz grin! [cu]| Right! Who's making the punch?
@snd splash bubble@.4 bubble@.8
> 3 burst | c:lutz sparkle @400,890 s1.85 act:throw@0,throw@.24,cheer@.5; p:pie @560,470 s.8 > @800,600 s.7 r200 ~260 e:lin d:.05-.26; p:pie @560,470 s.8 > @880,600 s.7 r300 ~300 e:lin d:.28-.5; p:bowl @840,700 s1.7 act:shake; c:griz laugh @1290,890 s1.55 act:cheer
+ | Lutz did. He used two pies. He called it the Meat Thing, and he saluted it.
@music awe
> 5.4 night [zoom:1.12] | p:moon @800,240 s1 > @800,480 s.34 e:io d:.1-.7; p:bowl @800,650 s2
+ | We put it in the middle of the roof, and the third moon slid into it, as softly as an egg.
+ | For a minute it was the loveliest thing I'd ever seen.
> 2.6 sparkle | sere/ball soft @800,430 s1.4 pose:clasp; p:bowl @800,860 s1.2
+ sere soft| What a nice *bowl*.
!! odo sparkle | I WAS INVOLVED
@eye lutz smile, hedda smile
@bg roof
@music party
@cast vorn shout, griz laugh, phil flat, anselm soft
vorn shout! [med]| A *TOAST!* TO THREE HUNDRED YEARS OF NOT DOING IT *AGAIN!*
griz shout! [cu]| TO LEAVING *EARLY!*
anselm soft~ [cu]| To puddles.
phil flat [med]| I'll have one glass. For *diplomacy*. A *small*
@snd gulp
# GLUG
> 1.2 burst [wy:60] | phil shock @800,440 s1.4 has:mug h1.5 pose:mouth
phil drunk [cu]| Oh. Oh, that's not *wine* at all, is it.
> 4.6 sunset | c:griz laugh @280,890 s1.55 act:cheer; c:phil drunk @650,890 s1.75 has:mug pose:hold act:sway; c:vorn laugh @1010,890 s1.4 act:cheer; c:anselm smile @1370,890 s1.55 has:mug pose:hold act:sway; p:"NINTH_TOAST" @800,90 s.9 r-4
+ | There was a second toast. There was a ninth.
+ | We never touched the bowl. I want that on record. Up to nine, we were *good*.
@music sneak
@cast odo drunk, lutz drunk, hedda flat
hedda flat~ [med]| It's ten to midnight. Somebody give Veyrholt's toast. Say something short, and *nice*, and then sit down.
> 1.8 lines | c:odo drunk @540,890 s2 act:point; c:lutz drunk @1090,890 s2 pose:hips@0,wave@.5
+ odo smug| The *Chosen One* would like to say a few words.
@music hero
lutz sparkle! [cu sparkle]| Friends! Elves! Moon ladies! *PRINCESS!*
> 2.6 burst | lutz sparkle @800,470 s1.7 > s1.85 pose:up2
+ lutz sparkle!| Tonight I drink to *PEACE!*
@music -
@snd clink
> 2.4 spot | c:lutz think @800,890 s1.95 act:look pose:scratch; p:mug @380,800 s1 r90; p:mug @590,850 s1 r-80; p:cup @1040,840 s1 r80; p:bottle @1240,810 s1 r95
+ | And he looked round for a glass. But he'd already drunk the glasses.
@cast odo drunk, lutz smile, hedda flat
odo drunk [two]| Lutz. Your hand. What does it *say* on your hand?
> 2.6 sparkle | p:palm0 @1050,480 s1.9; lutz smile @480,450 s1.4 pose:up2
+ lutz smile| Nothing! I *washed* them! *Specially!*
@snd dun
!! hedda horror | HE WASHED THEM
. 1 crickets [wide]
> 2.2 night [zoom:1.3] | c:lutz smile @800,890 s1.7 act:reach@0,carry@.35; p:bowl @920,680 s1.1 > @920,680 s1.1 > @800,215 s1.1 e:io d:.1-.62
+ | He picked up the bowl. The *whole* bowl.
@snd gulp
# GLUG
> 1.4 inkburst [wy:60] | c:lutz neutral @800,900 s2.3 pose:mouth2; p:bowl @800,235 s1.35 r-14 act:shake
> 2.8 chase | p:swan @1330,840 s.6; c:odo horror @-80,890 s1.9 > @1130,890 s1.9 act:run e:lin
+ odo shout!| *LUUUUUTZ!*
@snd slide crash@.7
> 1.5 redburst [quake] | c:odo horror @480,640 s2 r10 > @760,470 s2 r80 > @920,640 s2 r118 act:fall e:lin; p:swan @1000,790 s1 r-40
+ | I slipped on a *swan*.
@snd gulp gulp@.4
# GLUG GLUG
griz shout! [cu lines]| DON'T LET HIM DRINK *ALONE!*
@snd gulp gulp@.3 gulp@.6
# GLUG GLUG GLUG
> 2.2 redburst [quake wy:56] | c:odo horror @1440,890 s1.8 flip act:reach; c:lutz neutral @800,900 s1.95 pose:mouth2; c:griz laugh @480,900 s1.6 pose:mouth2; c:anselm smile @1110,900 s1.6 pose:mouth2; p:bowl @800,300 s2 r-6 act:shake
@music -
@bg roof2
@cast lutz smile, odo drunk, phil drunk
. 1.4 crickets [cu:lutz]
lutz smile [cu]| Ahh.
| It was very quiet. It took me a moment to see what was wrong with the sky.
> 3 night | p:pinkmoon @330,260 s.5; p:bluemoon @1270,230 s.7
+ | There was *less* of it.
phil shock [med]| Where's the third moon?
odo horror~ [cu]| It's behind a cloud.
phil shock [two]| There aren't any clouds.
odo horror~ [xcu]| It's behind a *small* cloud.
@snd burp
# hic
> 2.6 night | c:lutz blank @800,890 s2 act:-@0,hop@.05,-@.22 pose:mouth@0,limp@.35; p:light @830,300 s.3 > @1180,120 s1 e:out ~80
+ | Lutz hiccuped. A little silver light came out, and went looking for somewhere to be.
@cast lutz blank, ione smile, odo blank
ione smile [med]| Mr Amberger.
. 1.2 [cu:lutz]
ione smile [cu]| That was my *grandmother*.
@snd dun
!! odo horror, lutz horror, hedda horror | YOU DRANK THE MOON
@music dread
hedda horror! [cu gloom]| The *tides*. The *calendar*. The *harvest*. Forty thousand years of *POETRY!*
@cast vorn neutral, ione flat, hedda horror
vorn shout! [med]| IS THAT A CRIME AGAINST *HUMANITY?*
ione flat [cu]| Humanity isn't the injured party, Headmaster. But it's in that *area*.
@music -
> 4 night | c:hedda horror @240,890 s1.6; c:odo blank @520,890 s1.65; c:lutz blank @800,890 s1.65; c:vorn blank @1090,890 s1.35; c:phil horror @1370,890 s1.65
+ | Nobody moved. Four hundred war machines in training, and not one of them breathed.
| Then, at the far end of the table, Professor Crake put down her cup.
@horrid Absolutely horrid, darling.
@bg roof2
@cast vorn blank, odo blank, lutz blank
. 1.6 [wide]
vorn blank~ [cu]| She said it.
year neutral~ [wide]| She *said* it.
@music party
@snd cheer
> 2 burst | p:star @200,200 s1.4 act:float; p:star @1400,240 s1.4 act:float; c:griz laugh @360,890 s1.6 act:cheer; c:vorn cry @800,890 s1.55 act:cheer; c:anselm smile @1250,890 s1.6 act:cheer
+ year shout!| SHE *SAID IT!!*
!! vorn cry | THE FOURTH MARK
vorn cry! [cu rain]| FORTY YEARS I HAVE WAITED TO HEAR SOMEBODY GET THE *FOURTH MARK!*
griz shout! [cu burst]| TOP OF THE YEAR! TOP OF *ANY* YEAR!
> 3.8 sunset [zoom:1.15] | c:odo sick @590,618 s1.3 act:sit pose:clasp; c:griz laugh @590,900 s1.35 act:hop pose:up2; c:lutz sparkle @1010,662 s1.3 act:sit pose:up2; c:vorn laugh @1010,900 s1.2 pose:up2
+ | They put us on their shoulders. I was being sick at the time, and it still felt *wonderful*.
@music -
@bg roof2
@cast hedda blank
| Then I saw Hedda.
hedda blank [med]| I have wanted that mark since I was nine years old.
hedda blank [cu]| I built a *village*. It had *window boxes*.
@tone gray
hedda blank [xcu]| And they got it for *drinking*.
!! hedda blank | FOR DRINKING
@tone -
@snd rumble
# GRRRMBLE
> 1.6 night [quake] | p:celestara @800,400 s1.5 > @800,460 s1.5 r4
@cast phil shock, ione smile, odo blank
phil shock [cu]| Why is the Upper Lawn *leaning?*
ione think [med]| Well. Grandmother holds the academy *up*.
phil horror [cu]| She *what?*
ione smile [cu]| She always has. Did nobody wonder?
@snd creak
> 4.4 night | p:celestara @800,330 s1.4 > @800,430 s1.4 r-3 e:lin; p:"3,000_FT" @340,220 s.8; p:"2,960_FT" @1270,220 s.8 o0 > o1 d:.5-.8
+ | It had been three thousand feet of the best education money can't buy. It was now slightly less than that.
@snd bell bell@1 bell@2
@music waltz
@cast sere/ball think, tongs shock, odo blank, lutz sick
sere think [med]| Is that *midnight?*
> 5 night | c:sere/ball think @800,890 s1.95 has:card2 h1.1 pose:hold
+ | The band had stopped. She was standing on the edge of the last carpet, all by herself, with her little gold card.
sere soft [cu]| He didn't come.
@music -
[react:odo:blank]| I put my hand in my pocket. There was a handkerchief in it.
> 2.6 spot | p:crumbs @800,470 s2.4
+ | There were some crumbs in the handkerchief.
odo flat [cu]| *Lutz.*
lutz sick [cu]| I needed something to line my *stomach*.
@snd crash
!! odo horror | HE ATE MY EARS
@music waltz
@cast sere/ball think, odo cry
sere think [med]| Mr Kettle? We seem to be *sinking*. Is it the gutters?
. 1.2 [cu:odo think]
odo think [cu]| ...It might be the gutters.
sere smile [cu sparkle]| Then I shan't worry. I know that you'll *see* to it.
!! odo sparkle | I'LL SEE TO IT
@music sneak
@cast odo sparkle, ione smile, lutz sick
ione smile [med]| Good. Because you're going to put her back.
odo shock [cu]| Of course. Absolutely. *How?*
ione soft [cu gloom]| There is a sacred *rite*.
> 5 night | p:teapot @400,480 s1.7 o0 > o1 d:0-.08; p:ice @800,480 s1.7 o0 > o1 d:.2-.3; p:bottle @1200,480 s1.5 o0 > o1 d:.42-.52 act:shake
+ ione soft| We need something *green*. Something *cold*. And something that *fizzes*.
> 4 abyss [pan:d] | c:lutz horror @800,-300 s2 > @800,1200 s1.3 e:lin act:fall
+ ione soft| He drinks them, and goes to the bottom of the deepest water in the world. She can rise from there.
odo think [two]| Green, cold, and fizzy.
ione smile [cu]| It's a sacred rite.
odo flat [med]| That's a *hangover cure*.
ione smile [cu]| It is a sacred rite, Mr Kessling, handed down from
odo flat [cu]| *Ione.*
. .8 [xcu:ione]
ione flat [med]| ...It's a hangover cure.
@cast odo flat, crake flat, hedda flat
crake flat [med]| How *educational*. Miss Brandt will go with you, and see that it's done properly.
hedda shock~ [cu]| Me? But I'm not... I didn't *do* anything...
crake flat [cu]| Quite. Think of it as a *group project*.
@snd crash
!! hedda horror | A GROUP PROJECT
`,
next: `
@music wood
> 2.4 forest | stag flat @800,470 s1.4
+ stag flat| hm.
> 2.6 burst | c:lutz smile @240,870 s1.6; c:lutz smile @520,870 s1.6; c:lutz smile @800,870 s1.6; c:lutz grin @1080,870 s1.6; c:lutz smile @1360,870 s1.6
+ odo horror!| There's *five* of him.
> 2.6 ruins | umber neutral @800,440 s1.4
+ umber| This is a *library*.
@card Episode 9: Something Green | It is only tea. It was only tea.
` });
