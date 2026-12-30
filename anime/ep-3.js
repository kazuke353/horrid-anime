/* Episodes 9 to 12. */
EPISODES.push({ n: 9, voice: 1, title: 'Something Green', about: "A hangover cure in three parts. The first part is in a forest full of illusions, and it's looking at them.",
thumb: 'forest | stag flat @1130,470 s1.5; c:lutz grin @200,890 s1.9 pose:hips; c:lutz smile @470,890 s1.9 pose:wave; c:lutz smile @740,890 s1.9 pose:clasp',
edbg: 'ruins', credits: [['Warden of the Expanse', 'It would rather not say'], ['Peer review', 'H. Brandt'], ['Lutzes', 'Five, briefly'], ['Badger', 'By arrangement']],
script: `
@bg gate2
@music sneak
> 4 gate2 [zoom:1.12] | p:drop @250,800 s1 > @810,800 s1 act:float e:lin; p:drop @170,830 s.8 > @730,830 s.8 act:float e:lin; p:drop @90,800 s.9 > @650,800 s.9 act:float e:lin; c:lutz sick @380,890 s1.9 pose:belly > @960,890 s1.9 act:sneak e:lin
+ | The next morning, everywhere Lutz walked, the puddles followed him. They kept a respectful distance, like *ducks*.
@cast odo sick, lutz sick, hedda flat, ione smile
hedda flat [med]| Rules. One. Nobody drinks *anything*. Two. Nobody drinks *anybody*.
lutz sick [cu]| She's moving about. I think she's looking for the *light switch*.
ione smile [cu]| Do keep her down, Mr Amberger. If she comes up on dry land, she'll come up as *weather*.
@snd up
@music waltz
> 6 celest | sere smile @1130,440 s1.4 pose:cheeks@0,pointup2@.5; p:letter @480,480 s2 r-8 > r-3
+ sere smile| "Dear Mr Kettle. We are now two thousand nine hundred feet up. I can see a *sheep*."
+ sere think| "Do hurry. But not on the sheep's account."
odo sparkle [cu sparkle]| She can see a *sheep*. Because of *me*.
@music sneak
ione think [med]| Until Celestara lands? I'd say four days. It would be faster, but Elves are mostly *hollow*.
> 4.4 map [zoom:1.1] | p:teapot @360,380 s1 o0 > o1 d:.1-.2; p:ice @800,260 s1 o0 > o1 d:.4-.5; p:bottle @1240,440 s.9 o0 > o1 d:.7-.8
+ hedda flat| Green, cold, and fizzy. That's a forest, a mountain, and an ocean.
hedda flat [cu]| Pack a *jumper*.
> 2.4 up | p:cloud @200,250 s1 > @-300,250 e:lin; p:cloud @1500,640 s1.2 > @900,640 e:lin; p:carpet2 @800,690 s1.1 act:float; c:hedda flat @500,740 s1.5 act:sit pose:cross; c:odo horror @800,740 s1.5 act:sit pose:hug; c:lutz smile @1100,740 s1.5 act:sit pose:up2
+ void smile| I'll take you. If we stay *low*. And nobody says the word "altitude".
@op
@bg forest
@music wood
@cast odo think, lutz sparkle, hedda flat, ione smile
| The Verdant Expanse™ is a sprawling forest full of illusion magic, ancient ruins, and creatures who seem to operate entirely on *instinct and vibes*.
[react:odo:flat]| I got that from the leaflet. I have nothing to add to the leaflet.
hedda think [med]| The old sign's still up. It used to be the *Weeping Wood*. Why would you change that?
lutz grin [cu]| It's *cheerier*.
ione think [cu]| It really did weep. You could hear it from our side of the sky. Then one night, four years ago, it *stopped*.
@snd knock
# RUSTLE
> 1 forest [shake] |
@cast griz grin, anselm smile, odo flat
griz grin! [wide]| YOU *MADE* IT!
> 3 forest | c:griz grin @430,890 s1.6 has:mug pose:drinkup; c:anselm smile @840,890 s1.6 flip has:mug pose:hold; p:barrel @1190,770 s1.1; p:mug @1360,830 s.8
+ | They had a barrel, a cheese, and a badger. The badger had a cup.
odo flat [med]| We left you on the *roof*. How did you get here *before* us?
anselm smile [cu]| We retreated in this direction.
griz smug [med]| You can't just walk in, mind. There's a *Warden*. It's got to *like* you.
hedda think [cu]| How do we make it like us?
griz smug [cu]| You don't. That's *how*.
@music -
@snd wind
> 4.4 forest [zoom:1.15] | stag flat @800,470 s1.1 > s1.25
+ stag flat| hm.
+ | It looked at us as though we were a song it had skipped.
@epi stag flat | Opinions: two. "hm" and "nah".
@bg forest
@cast stag flat, lutz sparkle, odo flat, hedda flat
@music hero
lutz sparkle! [cu sparkle]| O noble beast! I, Lutz Amberger, the *CHOSEN ONE*, do hereby
@music -
stag flat [cu]| nah.
@snd whoosh hit@.5
> 1 chase | c:lutz horror @1100,560 s1.9 r200 > @-300,200 s1.9 r-400 act:fall e:lin
# THUD
> 2.6 forest [wy:70] | c:lutz blank @330,-60 s1.6 r180 pose:limp; c:stag flat @1120,890 s1.75
+ | Lutz was in a tree, forty feet away. The stag hadn't *moved*.
@cast hedda smug, stag flat, odo
hedda smug [med]| Hedda Brandt. First in my year. I've prepared a short statement about my respect for wild places. It has four *parts*.
stag flat [cu]| too much.
hedda shock [cu]| I can be *less!*
stag flat [two]| see, that.
> 5 gloom [zoom:1.2] | c:hedda flat @800,890 s2.05 act:shake pose:guard
+ | Nobody had ever told Hedda she was too much. She was being less, *harder* than anyone has ever been anything.
@music wood
@cast ione smile, stag flat, odo
ione smile [med]| Good morning. What lovely flowers. Are they yours, or are they *visiting?*
stag smile [cu]| cute.
@snd dun
. 1.2 [xcu:stag]
stag flat [cu]| you.
odo shock [cu]| Me?
stag flat [cu]| what's your *deal*.
@music -
. 1.6 crickets [two:odo]
> 5.6 forest [zoom:1.2] | c:odo think @800,890 s1.9 pose:hips@0,limp@.35,hips@.62,belly@.74,limp@.9
+ | I tried to look brave. Then I stopped trying.
+ | Then I stopped trying to look like somebody who had stopped.
@music wood
> 3.6 forest | c:odo sleepy @800,890 s1.9 pose:limp; p:leaf @500,-60 s1 > @700,980 s1 r240 e:lin; p:leaf @1100,-200 s.8 > @960,980 s.8 r-200 e:lin
+ | After a while there was just a forest.
stag smile [cu]| you're *alright*.
@trans white
@bg forest
@cast odo soft, lutz neutral, hedda flat, ione smile
ione think [wide]| It let us in. Do mind the fog. It's only illusion magic. It shows you something slightly *better* than what you've got.
@snd harp
@music waltz
> 3.8 sparkle | sere soft @800,1000 s1.4 pose:clasp > @800,440 s1.4 e:out
+ sere soft| Odo.
odo soft [cu sparkle]| ...
sere soft [cu sparkle]| Odo Kessling. I got your letter. I understood it *perfectly*.
. 1.6 [xcu:odo]
@music -
odo flat [cu]| That's how I knew that it wasn't real.
odo flat [med]| She'd got my *name* right.
@snd pop
> 1.6 forest | sere soft @800,440 s1.4 pose:clasp > @800,440 s1.4 o0
@music wood
@cast odo flat, ione soft, lutz neutral
ione soft [med]| It was a very good one, Mr Kessling. You held out longer than *most*.
odo flat [cu]| Everybody hold hands. Lutz, hold my hand.
@snd dun
> 1.6 forest [zoom:1.3] | c:odo flat @800,890 s1.95 pose:give
+ lutz smile| *Which one?*
@eye lutz grin, lutz smile
@bg forest
@music sneak
> 5 forest | c:lutz smile @220,890 s1.8 pose:wave@.1,hips@.6; c:lutz smile @510,890 s1.8 pose:clasp; c:lutz grin @800,890 s1.8 pose:hips@0,flick@.5; c:lutz smile @1090,890 s1.8 pose:chest; c:lutz smile @1380,890 s1.8 pose:wave@.3,front@.7
+ | Five Lutzes. Same hair, same jaw, same rented sword.
+ | They all smiled at me. Four of them looked as if they'd remember my *birthday*.
!! odo horror, hedda horror | FIVE OF HIM
@cast odo flat, lutz smile, hedda flat
hedda flat [med]| Ask them something only *he* would know.
odo think [cu]| Lutz! What's the capital of Veyrholt?
> 1.6 sparkle | lutz smile @800,450 s1.6 pose:palm
+ lutz soft| Veyrholt *is* the capital.
> 1.6 sparkle | lutz soft @800,450 s1.6 pose:chest
+ lutz soft| It has no capital. It's a school.
> 1.8 sparkle | lutz smile @800,450 s1.6 pose:clasp
+ lutz smile| Before that, Odo, how are *you?*
> 2 grey | lutz grin @800,450 s1.6 pose:pointup
+ lutz grin| "V".
. 1.4 crickets [cu:odo]
@music waltz
[react:odo:think]| So we took the nice one.
> 5.4 forest | c:lutz soft @480,890 s1.95 pose:chest@0,hand@.45; c:hedda soft @1010,890 s1.85 has:bag:0 pose:hold; p:leaf @500,-60 s.8 > @700,980 s.8 r240 e:lin
+ | He was quiet. He held branches back for people. He apologised to a *tree*.
+ lutz soft| Hedda, that bag looks heavy. May I?
@cast hedda soft, lutz soft, odo flat
hedda soft [cu sparkle]| ...*Thank* you.
hedda soft~ [two:odo]| Kessling. This one's *wrong*, isn't it?
odo flat~ [cu]| Yes.
hedda soft~ [cu]| Can we *keep* it?
. 1.3 [xcu:odo]
odo flat~ [med]| Say nothing. Walk faster.
@music -
# CRASH
@snd crash
> 1.4 redburst [quake] | lutz angry @800,440 s1.5 pose:fists2
lutz shout! [cu lines]| THAT'S NOT ME! *I'M* ME! I'VE EATEN A *BEE!*
> 1.8 forest | c:lutz shout @400,890 s1.95 pose:sidef; p:bee @640,300 s1.1 act:flap; c:odo blank @1050,890 s1.85; c:hedda blank @1330,890 s1.75
@snd harp
@music waltz
> 5.6 sparkle | c:lutz soft @800,890 s2 pose:chest > @800,850 s2 o0 act:bow@0,-@.4 d:.45-1
+ | The good Lutz bowed, wished us well, and turned into mist.
hedda soft [cu]| ...
[react:hedda:soft]| Hedda watched him go. I've never seen her watch *anything* like that.
@music awe
@trans fade
@bg ruins
@cast hedda sparkle, odo think, lutz grin
| In the middle of the forest were The Verdant Ruins™. It was once a city of scholars. Now it's *moss*, with some city in it.
hedda sparkle [cu sparkle]| Look at the *shelving*.
umber neutral~ [wide]| *Shhhh.*
. 1 [cu:odo shock]
> 2.6 ruins | umber neutral @1900,440 s1.4 > @800,440 s1.4 e:out pose:sidef@0,shh@.5
+ umber neutral| This is a *library*.
!! odo horror, lutz horror | HE'S BONES
@cast umber neutral, odo shock, hedda think, lutz
umber neutral [med]| Dr Umberfen. Potable Astronomy. Forgive me if I don't get up. I've got moss in the *hip*.
hedda think [two:umber]| How long have you been here, Doctor?
umber neutral [cu]| Nine hundred years. I sent off a paper. I'm waiting for *peer review*.
odo shock [cu]| Nine *hundred*...
umber angry [cu gloom]| *Reviewer Two* had some concerns.
hedda think [med]| What's the paper about?
@snd pen
> 4.4 spot | p:form @800,470 s2.4 r-4; p:"ON_THE_DRINKABILITY" @800,150 s.7; p:"OF_THE_THIRD_MOON" @800,260 s.7
+ umber smile| Oh, it's very *theoretical*.
@music -
. 1.6 crickets [wide]
@snd burp
# hic
> 3.6 ruins | c:lutz blank @380,890 s2 pose:mouth@0,limp@.4; c:umber neutral @1160,890 s1.95 pose:front@0,limp@.45; p:light @440,330 s.4 > @1160,300 s.6 > @1560,120 s.6 e:lin ~60 d:0-.8
+ | A small silver light floated out of him, went in through the doctor's left eye socket, and came out through the right.
umber shock [cu]| You *replicated* it?
lutz grin [cu]| I did it in *one!*
@music party
umber cry! [cu rain]| Nine hundred years! They said it couldn't be done! They said, "Umberfen, where would you get the *BOWL!*"
ione flat [med]| I feel I should mention that she's my grandmother.
umber sparkle [cu sparkle]| Madam, she's a *landmark result*.
@music wood
odo think [med]| Doctor, we need something green. For the rite.
umber think [cu]| *Green*. Hm. Come through to the sanctuary.
@cast -
> 4.6 ruins [zoom:1.3] |
+ | There have always been rumours about the sanctuaries hidden in the ruins. People have *died* looking for them.
umber neutral [cu]| It's the staff room.
@music -
@snd up
> 9 ruins [zoom:1.12] | c:hedda sleepy @800,890 s1.85 pose:limp@0,spread@.35,hug@.75; p:leaf @620,-60 s.7 > @700,980 s.7 r200 e:lin; p:leaf @1060,-300 s.6 > @960,980 s.6 r-240 e:lin
+ | There was one armchair, and the sun coming down onto it through nine hundred years of leaves.
+ | Hedda stood in the light with her eyes shut. She wasn't the best at it, and she didn't seem to mind.
+ | I thought: I'll remember this when I'm old.
@cast odo flat, lutz neutral
lutz neutral [cu]| Is there a *loo?*
[react:odo:flat]| I thought: I'll remember that as well.
@music sneak
> 3 spot | p:teapot @800,500 s2.4 act:pulse
+ umber neutral| Here we are. I put the pot on just before I died.
@bg ruins
@cast umber neutral, odo think, hedda flat
odo think [med]| It's green.
umber neutral [cu]| It *wasn't*.
> 2 grey [zoom:1.3] | p:teapot @800,500 s3
+ odo horror~| It's *looking* at me. Is it alive?
umber flat [cu]| It's *faculty*.
umber neutral [med]| It's got tenure. But I'd let you have some, if somebody would review my paper. *Anybody*. I don't even need it to be *good*.
@snd pen
> 2.6 lines | hedda flat @800,450 s1.5 pose:reach
+ hedda flat| Give it here.
[react:hedda:angry]| She'd been reading it upside down for ten minutes, with her jaw *clenched*.
@music hero
hedda angry [cu]| The argument is *circular*. The footnotes are from the wrong *century*.
umber sparkle [cu]| Go *on*.
hedda shout! [cu lines]| THIS DIAGRAM OF THE MOON IS A DRAWING OF AN *EGG!*
umber cry! [cu rain]| *GO ON!*
hedda evil [xcu]| And on page nine, you've spelled your own *name* wrong.
@snd hit
!! umber sparkle | NINE HUNDRED YEARS I'VE WAITED FOR THAT
umber cry [cu sparkle]| That was the most *beautiful* thing anyone's ever said to me. Take the pot. Take the *cup*.
@snd tada
> 3.2 greenburst | p:teapot @800,480 s2.6 act:float; p:"GREEN" @800,160 s1.2 r-4
+ | So we had something green. It had *opinions*, but it was green.
@music sneak
@cast hedda think, umber neutral, odo
hedda think [med]| Doctor. Four years ago, when they changed the forest's name. Did you see who *did* it?
umber think [cu]| Two visitors. *Singing*. One of them was very large. So was the other one.
umber neutral [med]| I told them this place was called "The Drowned Stacks, Where Knowledge Goes to Rot". They said that was *a downer*.
> 3 gloom | p:crayon @800,460 s2.2 r-20 > r20
+ umber neutral| Then they got out a *crayon*.
@music night
@trans fade
@bg bazaar
> 3 bazaar2 | p:pillow @620,700 s1.5; c:odo sleepy @700,760 s1.75 r-88 pose:limp act:-@0,flail@.72; p:pigeon @660,-100 s1.3 > @500,600 s1.3 e:bounce d:.2-.7
+ | That night a pigeon landed on my face.
> 7 celest | phil flat @1080,440 s1.3 has:letter h1.3 pose:show; p:cloud @420,700 s1.4
+ phil flat| "To the criminals. Celestara stands at two thousand two hundred feet. The fountains lean, but morale is *flawless*."
+ phil think| "We passed close to a cow. No Elf living has seen one from the *side*. There is now a committee."
> 3.8 sparkle | sere smile @760,440 s1.4 has:letter h1.3 pose:show@0,chest@.7
+ sere smile| "P.S. The gutters are holding *beautifully*. I've told everybody that I know you."
!! odo sparkle | SHE'S TOLD EVERYBODY
@bg night
@cast odo neutral, hedda flat
@music night
| I couldn't sleep. Hedda was on the roof, sharpening something that was already sharp.
hedda soft [med]| When I was nine, the Headmaster came to our school. He asked what we wanted to be. Everybody said knight, or queen. I said "*feared*".
hedda soft [cu]| And he *cried*. He said, "Finally". Nobody had ever been pleased with me before.
. 1.2 [cu:odo soft]
hedda flat [med]| So I've worked every day since. And you did it by accident. With a *swan*.
odo think [two]| In fairness, it was a very slippery swan.
hedda flat [cu]| I folded it to be *elegant*.
. 1.2 [two:hedda]
hedda soft~ [cu]| ...It was a bit slippery.
odo flat [cu]| I'm terrified of you.
hedda shock [cu]| ...*Really?*
odo flat [med]| All the time.
@music waltz
hedda soft [cu sparkle]| Thank you, *Odo*.
| It was the first time she'd ever used my name.
@music -
@snd slide crash@.7
> 1.6 night [quake] | c:lutz horror @1200,-500 s1.7 r120 > @1200,800 s1.7 r250 e:in act:fall; c:odo flat @400,890 s1.75; c:hedda flat @740,890 s1.75
+ | It was Lutz. He'd been *listening*.
`,
next: `
@music snow
> 2.4 cave | wyrm grin @800,470 s1.4
+ wyrm grin| Shoes off at the door, please.
> 1.8 redburst | c:hedda angry @800,860 s2.2; p:feather @1150,500 s1.4 r40 act:shake
+ hedda angry| I don't *laugh*.
@snd boom
> 2 burst [quake] | p:cannon @400,620 s1.8 act:shake; dagny shout @1100,440 s1.3
+ dagny shout!| WHO'S ON MY *BOAT?*
@card Episode 10: Something Cold, Something That Fizzes | Please do not make her laugh.
` });

EPISODES.push({ n: 10, voice: 1, title: 'Something Cold, Something That Fizzes', about: "A dragon who has been legally renamed, a laugh that has killed a cow, and a pirate king's marriage.",
thumb: 'cave | wyrm grin @1080,470 s1.35; hedda horror @430,450 s1.35; p:feather @760,300 s1.4 r40',
edbg: 'isles', credits: [['The laugh', 'Hedda Brandt. Performed live. Never again.'], ['The mountain', 'South face only'], ['Cannons', 'His lawyer'], ['Socks', '9']],
script: `
@bg snow
@music snow
@wear odo parka
@wear lutz parka
@wear hedda parka
@wear ione parka
> 6 snow [pan:r] | p:cloud @300,200 s1 > @200,200 s1; p:carpet2 @850,770 s1.1 > @800,770 s1.1 act:float; c:hedda/parka flat @560,800 s1.45 act:sit pose:hug; c:odo/parka flat @850,800 s1.45 act:sit pose:hug; c:lutz/parka smile @1140,800 s1.45 act:sit pose:up2
+ | The Frostspine Peaks™. We came over the last ridge about nine inches off the ground, with the carpet's eyes shut.
+ void horror~| Tell me when it's *over*.
@cast odo neutral, lutz grin, marta flat
marta flat [med]| Feet.
odo think [cu]| Pardon?
marta flat [cu]| How many *pairs?*
odo think [two]| Pairs of... feet?
marta flat [cu]| *Socks.*
odo neutral [med]| Oh. One.
. 1.2 wind [xcu:marta]
marta flat [cu]| One pair on? Or one pair *total?*
[react:odo:blank]| I understood then that we had come to a place with different values.
@epi marta flat | Runs the best inn on Snowsocks Mountains™. The others got eaten.
@bg snow
@cast odo think, marta flat, lutz smug
marta flat [med]| Keep your boots tied. *It's* about.
marta flat [cu]| It came down every winter and ate a village. You knew where you *were*.
marta think [med]| Then the name got changed. And next morning it stood there in the square, and it...
. 1.4 wind [cu:odo think]
marta shock~ [cu gloom]| It *tickled* us.
lutz smug [med]| I'm not worried. Chosen Ones don't have nerve endings.
@music -
> 2 snow [zoom:1.2] | c:lutz/parka smug @1010,890 s2 pose:hips; c:marta flat @600,890 s1.9 act:bow@0,-@.55 pose:hand
+ | She touched him lightly on the ankle.
@snd boing
!! lutz/parka horror | HEEEEEE
@op
@bg cave
@music snow
@cast odo think, lutz neutral, hedda flat
> 5 cave [zoom:1.12] | wyrm smile @960,430 s1.1; p:sock @360,760 s1 r30; p:sock @520,800 s1 r-60; p:sock @1330,790 s1 r100; p:sock @1200,820 s1 r10; p:sock @700,830 s1 r80; p:sock @940,840 s1 r-20
+ | There was a hill of socks the height of a house, and on top of the hill, in half-moon glasses, sat the *Wyrm*.
wyrm flat [med]| Shoes off at the door, please. I'm not an *animal*.
@epi wyrm grin | Formerly Skarnvoldr, Eater of Villages. Then somebody filed the paperwork.
@bg cave
@cast odo think, wyrm smile, hedda flat, lutz neutral
odo think [cu]| And you just... stopped eating people?
wyrm flat [med]| It's a registered name, dear. It's *binding*. If I ate somebody now, it'd be *misrepresentation*.
lutz think [cu]| Do you *miss* it?
wyrm soft [cu]| I miss the *running*. I used to get princesses, you know.
@snd shing
odo shock [cu]| What did you *do* with them?
wyrm soft [cu]| We mostly just *talked*. You'd be surprised how few people ask them anything.
@snd pen
> 2 paper | c:odo think @480,890 s2 act:write; p:form @1060,500 s2.2 r6
+ | I wrote that down.
@music sneak
odo neutral [med]| We've come for something cold.
wyrm smile [cu]| The First Ice. Coldest thing there is. It's under the hill. *Somewhere*.
wyrm grin [cu gloom]| Keep a straight face, and I'll dig it out for you. Which of you is the most *dead inside?*
. 1 [wide]
> 2 lines | c:lutz/parka smile @330,890 s1.85 act:point; c:hedda/parka flat @1270,890 s1.75 act:point flip; c:odo/parka flat @800,890 s1.95 pose:limp
+ lutz smile| Him.
@snd clink
> 3 spot [zoom:1.15] | odo/parka flat @470,460 s1.4; wyrm grin @1130,470 s1.25; p:feather @810,560 s1.3 r50 act:shake
+ wyrm smile| "Left foot."
> 2 redburst | c:odo/parka flat @800,890 s2.05 act:shake pose:cross
. 1 [xcu:odo flat]
lutz flat~ [cu]| Imagine Vorn in the *bath*.
> 1.8 rain | c:vorn neutral @800,900 s1.7 pose:palmhip; p:tub @800,790 s1.3; p:duck @1130,600 s1.2 act:swim; p:bubble @420,300 s2 act:float; p:bubble @1230,240 s1.5 act:float
. .9 [xcu:odo blank]
lutz flat~ [med]| Little *hook* on the door. For the moustache.
@snd whine
> 2.4 redburst [quake] | odo/parka blank @800,460 s1.6 act:shake
@music -
> 3 cave | c:wyrm shock @1100,890 s1.7 pose:hips@0,scratch@.45; c:odo/parka flat @480,890 s1.9 pose:limp
+ wyrm shock| Nothing. Not a flicker. It's like tickling a *door*.
odo flat [cu]| I'm a *student*.
wyrm soft [med]| Magnificent. You poor boy.
@snd dun
> 3.6 gloom [zoom:1.2] | wyrm grin @800,460 s1.4
+ | And then the Wyrm turned its head, and looked over its glasses at *Hedda*.
@music dread
wyrm grin [cu]| And what about *you*, dear?
hedda flat [cu]| I don't laugh.
wyrm smile [cu]| *Everybody*
hedda angry! [cu]| I said I *don't!*
[react:hedda:horror]| She'd gone very still. I'd never seen her frightened before.
odo think [med]| I really wouldn't. She's got a *look*.
wyrm grin [cu]| Dear, they've *all* got a look.
@music -
> 2.4 void | p:feather @800,-200 s2 r20 > @800,470 s2 r-10 e:out
+ | It was one touch. Left heel. Hardly anything.
. 1.4 wind [cu:hedda sick]
hedda sick [cu]| ...hk.
. 1 [xcu:hedda]
# HA
> .7 burst [shake wy:80] | hedda/parka laugh @800,420 s1.3 > s1.6
@snd boom crash@.3 cheer@.2
!! hedda/parka laugh | HRAAAAH HA HA HA HA HA
@snd rumble boom@.5
> 2.4 snow [quake] | p:pigeon @800,500 s1 > @1700,100 s1 act:flap; p:pigeon @700,560 s.8 > @1600,-60 s.8 act:flap; p:ice @500,300 s1 > @-200,100 s1 r300; p:"HA" @300,500 s1.4 r-20 > @100,420 s2; p:"HA" @1200,600 s1.4 r14 > @1500,560 s2
+ | Birds left. A bird that had been *frozen* left.
!! wyrm horror, lutz/parka horror, odo/parka horror | MAKE IT STOP
@snd rumble rumble@1 crash@1.6
> 4 white [quake] | p:cloud @200,300 s2 > @900,700 s2 e:lin; p:cloud @1000,100 s2.4 > @1500,900 s2.4 e:lin; p:cloud @500,-200 s2.6 > @1100,600 s2.6 e:lin; p:ice @300,200 s1.4 > @1000,1000 s1.4 r300 e:lin; p:"HA_HA_HA" @800,230 s1.2 r-4
+ | The whole south face of the mountain let go. It went past the mouth of the cave for about four minutes.
@bg cave
@cast wyrm shock, hedda blank, odo shock, lutz blank
. 2 wind [wide]
wyrm shock [med]| I've eaten eleven *villages*. I've never heard a sound like that.
hedda blank~ [cu]| It killed my grandfather's cow.
lutz blank~ [two]| Was the cow *near* you, or
hedda blank~ [cu]| Next *field*.
@music waltz
odo soft [cu]| It's a good laugh. I mean it. You should do it more.
odo think [med]| Not *indoors*.
hedda shock [cu]| ...
[react:hedda:soft]| She turned round, and looked at the wall of the cave for quite a while. Her ears had gone red.
@music snow
wyrm neutral [med]| Well. It's *shifted*, anyway.
@snd tada
> 4 blueburst | p:ice @800,470 s3 act:float; p:"COLD" @800,160 s1.2 r-4
+ wyrm smile| First Ice. Older than winter. Do take it. Please take it, and please take *her*.
@snd creak
> 1.6 blueburst | c:lutz/parka horror @720,890 s2 act:shake has:ice h1.1 pose:reach
!! lutz/parka cry | IT'S GOT MY HAND
@wear odo -
@wear lutz -
@wear hedda -
@wear ione -
@eye hedda laugh, wyrm horror
@bg bazaar2
@music night
> 8 celest [zoom:1.05] | phil flat @480,440 s1.25 pose:palm@0,front@.5; sere think @1140,440 s1.25 flip pose:chin
+ phil flat| "One thousand four hundred feet. The Cow Committee has split. Certain prefects have been trying something called *mud*."
+ sere think| "P.S. Mr Kettle, what is a cow *for?*"
@cast odo sparkle, ione soft, lutz think
odo sparkle [cu sparkle]| She wants my *opinion*.
@music -
> 3.6 bazaar2 | c:odo shock @480,890 s1.9 pose:shrug; c:ione soft @1080,890 s1.9 o.35 pose:front
+ odo shock| Ione? I can see the *well* through you.
@music sad
> 5 night | ione smile @800,440 s1.4 o.5 pose:palm2@0,chest@.55
+ ione smile| Oh, that. Lunari wax and wane, Mr Kessling. When she's *new*, you wouldn't see us at all.
odo shock [med]| But she's inside *Lutz*.
> 3.4 night | ione soft @800,440 s1.4 o.5 pose:temple
+ ione soft| Yes. It's rather dark in there.
> 4 night | ione smile @800,440 s1.4 o.45 > o.35 pose:front
+ ione smile| About three days, before I'm only a *voice*. Please don't fuss. It would embarrass us both.
[react:odo:soft]| It hadn't crossed my mind that people like her could be scared.
odo shout! [cu sparkle]| WE'LL GET HER BACK! I SWEAR! ON MY *BARREL!*
> 2.8 sparkle | ione laugh @800,440 s1.4 o.5 pose:mouth
+ ione laugh| Oh, *don't*. Oh dear. On the *barrel*.
@trans white
@bg isles
@music sea
@cast odo think, lutz sparkle, hedda flat
| The Azure Isles™. Pirate kings and storm sorcerers duel here, under thunderclouds. They're very pretty between *explosions*.
griz shout! [wide]| AHOY!
@bg deck
@cast griz grin, anselm smile, odo flat, hedda flat
odo flat [cu]| Of course.
griz grin [med]| Like her? We *borrowed* her!
hedda think [cu]| Who *from?*
@snd boom
# BOOOM
griz smile [med]| Her!
@epi dagny shout | King of the third island. And the fifth, at weekends.
@bg deck
@cast dagny shout, odo shock, griz grin
dagny shout! [cu]| WHO'S ON MY *BOAT?*
griz grin [two]| Evening, Dagny!
dagny flat [med]| Oh, it's you. Hello, Griz.
odo think [cu]| How many kings *are* there?
dagny flat [med]| Fourteen.
odo think [cu]| How many *islands?*
dagny flat [cu]| Eleven.
odo think [two]| So who's in *charge?*
@snd boom boom@.4 boom@.8
> 2 fire [quake] | c:dagny shout @800,890 s1.85 pose:fistup act:shake; p:cannon @270,680 s1.3 act:shake; p:cannon @1330,680 s1.3 flip act:shake; p:"ME" @260,240 s1.3 r-10; p:"ME" @800,110 s1.2; p:"ME" @1340,260 s1.2 r12
+ kings shout!| *ME!*
@snd thunder
# KRAKOOM
> 1 inkburst [quake] | p:spark @800,450 s4
@cast dagny angry, benedikt cry, odo shock
benedikt cry! [cu rain]| You've moved my *CHAIR!*
dagny shout! [cu]| IT WAS ON *FIRE*, BENEDIKT!
benedikt cry! [cu rain]| It was on fire where I *LIKED* it!
@epi benedikt cry | Best storm sorcerer in the Azure Isles™. Her husband. EX-husband. It's in proceedings.
@bg deck
@cast dagny flat, odo think, benedikt cry, hedda flat
odo think [med]| How long have you been in proceedings?
dagny flat [cu]| Nine years.
@snd boom
# BOOOM
dagny flat [med]| That was his *lawyer*.
hedda flat [med]| We need something that fizzes. Does anyone here have something that *fizzes?*
@music -
. 1.6 [wide]
benedikt shock [cu]| ...She'd never have *kept* it.
dagny flat [cu]| Kept what?
benedikt soft [med]| There was a storm, the night we were married. I bottled it. For the *anniversary*.
dagny flat [xcu]| Never seen it.
> 2.4 deck | p:pigeon @800,430 s2
+ | She said it too fast. A *gull* noticed.
hedda flat~ [med]| They only talk by *cannon*.
@music sea
@cast dagny angry, lutz grin, benedikt angry, odo flat
lutz grin [cu]| Leave this to me. I'm brilliant with couples. My parents have been married *eight times*.
dagny shout! [cu]| You flooded my flagship on my *BIRTHDAY!*
> 2.6 burst | c:lutz smile @800,890 s2.05 pose:reach@0,side@.4
+ lutz smile!| She'd like the ship *bailed out!*
odo think [cu]| No. "You *remembered* my birthday. And then it got on everything."
. 1 [cu:benedikt shock]
benedikt cry! [cu rain]| You made fourteen other people *KING!*
> 2 burst | c:lutz smile @800,890 s2.05 flip pose:reach@0,side@.4
+ lutz smile!| He'd *also* like to be king!
odo soft [cu]| "I thought I was the one you shared a throne with."
. 1.2 [cu:dagny shock]
@music waltz
@snd wind
dagny cry! [cu rain]| I KEPT THE *BOTTLE*, YOU KNOW!
. 1.6 [xcu:benedikt]
[wide]| One by one, the cannons went quiet. It was the first time in nine years you could hear the *gift shop*.
> 4.6 night | dagny soft @560,440 s1.35 has:bottle h1.6 pose:show
+ dagny soft| It got me through the winters. You could put it up to your *ear*.
benedikt cry [cu]| You *kept* it.
dagny soft [cu]| Don't make it *weather*, Benedikt.
odo soft [med]| Open it. *Together*.
benedikt soft [two:dagny]| I'd have to come over *there*.
> 3.6 sunset | c:benedikt soft @1500,890 s1.85 > @980,890 s1.85 act:walk e:out flip; c:dagny soft @600,890 s1.85 pose:cross@0,hand@.6
+ | He came over there. She took his cloud off, and hung it on a peg.
# FZZZZZ
> 4.4 pinkburst | c:dagny smile @610,890 s1.95 act:sway pose:clasp; c:benedikt smile @990,890 s1.95 act:sway flip pose:clasp; p:heart @800,250 s1.4 act:pulse; p:star @300,300 s1.2 act:float; p:star @1300,260 s1.2 act:float
+ | It was a warm storm. It smelled of *cake*.
keith neutral~ [wide]| ...Are we still doing the war?
dagny shout! [cu lines]| NOT *NOW*, KEITH!
@snd tada
> 3 pinkburst | p:bottle @800,480 s2.6 act:shake; p:"FIZZY" @800,160 s1.2 r-4
+ | There was some left in the bottom. It fizzed. It also *growled*.
@music sea
@cast dagny smile, hedda think, odo think, griz blank
hedda think [med]| King Dagny. Four years ago, somebody renamed these islands.
dagny think [cu]| Aye. They used to be the *Drowning Teeth*. Now people come here on their *holidays*.
dagny soft~ [cu]| I've got a gift shop. I love the *tea towels*.
odo sparkle [cu sparkle]| Have you got one that'd do for a *princess?*
> 4 sparkle | c:odo sparkle @420,890 s1.95 pose:clasp; p:towel @1050,440 s2.2 r-4 act:wave
+ | It had a drawing of an island on it, exploding. I folded it up, and put it inside my shirt.
hedda think [med]| *Who* renamed them?
dagny flat [cu]| Two strangers with a crayon. They asked me what rhymed with "teeth". I said "grief". They said, "Oh, *love*. No."
@snd whine
> 2.2 deck [zoom:1.3] | c:griz blank @800,890 s1.7 pose:back act:look; p:"?" @1130,240 s1
+ | Behind her, Griz had become very interested in a *rope*.
@music party
@trans fade
@bg bazaar
> 8 celest | phil drunk @800,440 s1.4 act:sway has:mug h1.4 pose:show
+ phil drunk| "LADS. Six hundred feet. We've found a *PUB*. We let a rope down, and a man *TIED A PIE TO IT*."
+ phil drunk| "I have been in the second year for a hundred and forty years, and I never knew there was *PIE*."
> 4.4 sparkle | sere soft @800,440 s1.4 pose:ears@0,clasp@.5
+ sere soft| "P.S. I can hear the ground from here. Is it always so *busy?* I've put on some shoes, in case."
!! odo sparkle | SHE'S PUT ON SHOES
@bg night
@music night
@cast odo neutral, lutz soft
> 4.6 bazaar2 | c:odo think @480,890 s1.9 pose:chin; p:crate @1080,800 s1.1; c:lutz soft @1080,740 s1.7 act:sit pose:limp; p:glow @1082,560 s.8 act:pulse
+ | We had all three. Lutz was sitting on a crate, with the moon shining out of his belly button.
lutz soft [med]| Odo. Can I ask you something serious?
odo flat [cu]| *Can* you?
lutz soft [cu]| What if I'm not the Chosen One? I've got a *face*, and that's all I've got. What if there's nothing else in there?
odo think [two]| There's a *moon* in there.
lutz soft [cu]| Apart from that.
. 1.2 [cu:odo soft]
odo soft [med]| You're the only friend I've made here. I didn't want one. You just kept *being* there.
lutz cry [cu rain]| *Odo.*
odo flat [cu]| Also, you know what the prophecy says. "By his deed the heavens shall be *drunk*."
lutz think [cu]| ...Drunk.
@music -
. 1.4 [two:odo flat]
lutz blank [xcu]| Odo. *Drunk.*
@snd dun
!! lutz horror, odo horror | OH, "DRUNK"
. 2 crickets [wide]
@music waltz
lutz sparkle [cu sparkle]| So I *AM* the Chosen One!
odo smile [med]| You're the Chosen One.
lutz soft [cu]| I sold your boots.
odo flat [cu]| When?
lutz smile [med]| Just now. While you were getting ready to say that.
`,
next: `
@music deep
> 3 abyss [pan:d] | p:bubble @800,300 s4 > @800,520 s4; c:odo shock @800,480 s1 > @800,700 s1
+ hedda flat| Next time. *Down*.
> 2.2 gate13 | attendant neutral @800,460 s1.4
+ attendant neutral!| DO YOU HAVE AN *APPOINTMENT?*
> 2 spot | p:crayon @800,460 s2.6 r-20 > r10
@card Episode 11: The Sunken Abyss™ | It is only a door.
` });

EPISODES.push({ n: 11, voice: 1, title: 'The Sunken Abyss™', about: "The deepest water in the world. At the bottom there's a gate, a desk, and a form.",
thumb: 'gate13 | attendant cry @1050,470 s1.45; c:odo horror @260,890 s2 pose:cheeks; c:lutz sick @560,890 s2 pose:mouth',
edbg: 'sea', credits: [['Doom', 'Never impending'], ['The deep', 'Itself'], ['Crayon', 'Burnt orange'], ['Sword', 'Returned Tuesday']],
script: `
@bg sea0
@music deep
@cast odo think, lutz sick, hedda flat
| The Sunken Abyss™. An ocean trench, far to the north, full of secrets, and guarded by colossal sea creatures.
> 3.4 sea0 [zoom:1.2] |
+ | There was nothing to see. Just flat black water. It looked like a *floor*.
lutz sick [cu]| She knows we're here. She's got her *coat* on.
griz shout! [wide]| THERE THEY *ARE!*
@cast griz grin, anselm smile, odo flat
odo flat [cu]| You retreated *north*.
anselm smile [med]| We ran out of west.
anselm soft [cu]| I've made you all a blessing. It's a *bubble*. You get in, and Plim keeps the water off.
odo think [two]| Your god of *puddles*. In the deepest place in the *world*.
anselm smile [cu]| He's *very* nervous.
@snd bubble bubble@.5 splash@1
> 3.4 spot | p:cup @800,600 s2.2; p:teapot @400,300 s1 r30; p:ice @800,200 s.9 > @800,480 s.6 e:in d:.1-.5; p:bottle @1200,300 s1 r-110
+ hedda flat| Something green. Something cold. Something that fizzes. *Drink*.
@snd gulp
# GLUG
> 1.4 greenburst [quake] | c:lutz horror @800,890 s2.1 has:cup act:shake pose:mouth
lutz sick [cu greenburst]| It's like being told off by a *salad*.
@music awe
> 4 night | ione soft @800,440 s1.4 o.18 > o.06 pose:clasp
+ ione soft~| Shall we? Oh, tonight, I expect. Do let's not make a *thing* of it.
. 1.6 wind [cu:odo soft]
@op
@bg abyss
@music deep
> 6.4 abyss [pan:d] | c:hedda soft @300,200 s1 > @300,330 s1 act:float; p:dome @300,200 s.38 > @300,330 s.38; c:odo soft @640,320 s1 > @640,470 s1 act:float; p:dome @640,320 s.38 > @640,470 s.38; c:lutz sick @980,220 s1 > @980,360 s1 act:float; p:dome @980,220 s.38 > @980,360 s.38; c:griz soft @1320,340 s.85 > @1320,480 s.85 act:float; p:dome @1320,340 s.38 > @1320,480 s.38
+ | Nobody said anything for the first hundred feet. I'd like that *noted*.
@tone dusk
> 7 abyss [pan:d] | p:glow @240,1000 s1 > @300,200 s1 e:lin; p:glow2 @560,1200 s.8 > @520,160 s.8 e:lin; p:glow @1010,900 s1.3 > @960,240 s1.3 e:lin; p:glow2 @1330,1300 s1 > @1360,200 s1 e:lin; p:glow @760,1500 s.7 > @740,420 s.7 e:lin
+ | The light goes from gold to green, and from green to a blue I haven't got a word for. Past the blue, there are other lights.
> 7 abyss | p:whale @1900,470 s2 > @1060,470 s2.1 act:swim; c:hedda soft @330,450 s1.5 act:float; p:dome @330,450 s.56; p:glow @700,160 s.7 act:float; p:glow2 @150,100 s.6 act:float
+ | Something the size of a church puts its eye against Hedda's bubble. She looks at it. Neither of them has a *grade* for this.
> 7 abyss | c:lutz soft @800,450 s1.5 act:float; p:light @800,450 s.8 act:pulse; p:dome @800,450 s.56; p:glow @300,250 s.8 act:float; p:glow2 @1290,300 s.9 act:float; p:glow @1180,760 s.6 act:float
+ | Somewhere beside us, Ione is humming. And from inside Lutz, very faintly, somebody hums it back.
> 9 abyss [zoom:1.15] | p:whale @1500,840 s.7 > @300,810 s.7 act:swim; c:odo soft @800,440 s1.5 act:float; p:dome @800,440 s.56; p:glow @260,620 s1 act:float; p:glow2 @1330,520 s1 act:float; p:glow @480,180 s.6 act:float; p:glow2 @1120,150 s.7 act:float
+ | I've wanted to be in a better place for as long as I can remember. It never crossed my mind that it might be *down*.
> 3 abyss | p:whale @1060,470 s1.6 act:swim; c:lutz sparkle @400,690 s1.4 act:point; p:dome @400,440 s.52
+ | Then Lutz pointed at the thing the size of a church, and mouthed a *word*.
@music -
> 1.8 void | p:"DELICIOUS" @800,450 s1.5
@tone -
@bg gate13
@music deep
@cast odo shock, hedda shock, lutz think
> 7.6 gate13 [zoom:1.12] |
+ | And there it was. The Thirteenth Gate of Never-Impending Doom™, anchored at the bottom of the world.
+ | Legend doesn't mention that there's a *desk*.
hedda think [med]| "Please ring for attention."
lutz grin [cu]| I'm ringing it.
odo shock! [cu]| Don't
@snd bell
# ding
> 1.4 spot | p:bell @800,500 s3
@music dread
@snd rumble rumble@1
. 2 [wide quake]
> 3.6 gate13 [quake] | attendant neutral @800,1500 s1.8 > @800,480 s1.8 e:out
+ attendant neutral!| GOOD *EVENING*.
!! odo horror, lutz horror, hedda horror | TEETH
@cast odo horror, attendant neutral, hedda horror
attendant neutral! [med plain]| WELCOME TO THE THIRTEENTH GATE OF NEVER-IMPENDING DOOM™. DO YOU HAVE AN *APPOINTMENT?*
odo horror~ [cu]| We don't. We're sorry. We'll go. We'll go *now*.
@music sad
attendant cry! [cu rain]| PLEASE DON'T *GO*.
attendant cry! [xcu]| NOBODY EVER RINGS THE *BELL*.
. 1.3 [cu:odo blank]
@epi attendant smile | The size of a cathedral. Has a small hat. Would love to hear about your day.
@bg gate13
@cast odo think, attendant soft, hedda think
attendant soft [med]| I USED TO BE *BUSY*. IT USED TO SAY "GATE OF *IMPENDING* DOOM". I NEVER GOT A LUNCH.
attendant soft [cu]| THEN SOMEBODY WROTE "NEVER" ON IT, AND SENT IN THE *FORM*. AND IT STOPPED.
hedda think [cu]| What stopped?
attendant neutral [cu]| DOOM.
@music -
@snd creak
> 3.6 gate13 [zoom:1.4] |
+ | We looked at the door. It was very big. It was *bulging* slightly.
@music sneak
hedda think [med]| A name on a form can't just stop *doom*.
odo think [cu]| It stopped the Weeping Wood weeping. It stopped the Wyrm eating people. It's a registered name. It's *binding*.
hedda shock [cu]| Who *registered* it?
@snd pen
> 6 spot | p:form @620,470 s2.8 r-5; p:crayon @1080,520 s2 r10
+ | The certificate was in crayon. There was a ring on it, from the bottom of a mug.
+ hedda think| "Names, one to six. We hereby own these now. Signed, G. Ostermann. And Bro. Anselm, his mark."
hedda blank [cu]| The mark is a *puddle*.
@snd shing
. 1.2 [wide]
> 2.6 grey [zoom:1.2] | griz blank @470,440 s1.3 act:look; anselm shock @1130,440 s1.3 act:look
@music party
griz think [cu]| Four years ago. *Freshers' week*.
anselm shock [cu]| Oh, *that* night.
!! griz shock, anselm shock | THAT WAS REAL?
@tone sepia
> 5.4 map | c:griz laugh @-100,890 s1.45 > @1500,890 s1.45 act:run e:lin; c:anselm smile @-400,890 s1.45 > @1200,890 s1.45 act:run e:lin; p:crayon @1180,440 s1 > @1400,400 s1 act:shake
+ griz grin| We were running away from something. We ran all the way round the *world*. And everywhere we stopped had such a *horrible* name.
> 3.6 paper | p:poster @260,470 s.95 r-4; c:griz grin @640,890 s1.55 flip act:write; p:"THE_WEEPING_WOOD" @1170,300 s.58; p:"THE_VERDANT_EXPANSE™" @1170,560 s.5 o0 > o1 d:.4-.6
+ anselm smile| So we did some *new* ones. And there was a form.
@tone -
@bg gate13
@cast griz grin, hedda blank, anselm smile, odo blank
hedda blank [cu]| You saved the world. By *accident*. In *crayon*.
@music hero
griz grin! [cu burst]| And then we *LEFT!*
anselm smile [med]| *Undefeated.*
@eye griz grin, anselm smile
@bg gate13
@music sneak
@cast attendant neutral, hedda think, odo think, lutz sick
hedda think [med]| There's something on the back. "Valid until the third moon next *sets*."
odo think [cu]| When does the third moon set?
> 3 night | ione soft @800,440 s1.4 o.12 pose:palm
+ ione soft~| Once every four years. On a *Thursday*.
odo smile [med]| Well, that's all right, then. She hasn't *set*. She's only...
@music -
. 1.6 crickets [cu:lutz blank]
lutz blank~ [cu]| Technically, I think she set on Thursday.
odo blank~ [two:lutz]| *Where?*
lutz blank~ [xcu]| In *me*.
@snd creak creak@1
# CREEEEAK
> 2.4 gate13 [quake zoom:1.4] |
!! odo horror, hedda horror, griz horror | THE DOOR
@music dread
> 6 void [quake] | p:cloud @800,500 s.6 o.2 > @800,450 s3 o.35; p:"SUNDAY_EVENING" @800,420 s.9 o0 > o1 d:.5-.8
+ | It had opened about an inch. What came out wasn't light. It was the opposite. It smelled of *Sunday evenings*.
@cast attendant shock, odo shock, hedda shock
attendant shock! [med]| OH DEAR. IT'S *IMPENDING*.
hedda shout! [cu]| Then we *RENEW* it! NOW! *HOW DO WE RENEW IT?*
attendant shock! [cu]| THERE IS A FORM. THERE IS ALSO A *FEE*. FOUR HUNDRED CROWNS.
odo horror! [cu]| We haven't got four *hundred crowns!*
@music -
@snd pop
> 2.6 gate13 | c:snibbet smug @800,1800 s2 > @800,830 s2 e:back pose:palm2; p:dome @800,1420 s.64 > @800,470 s.64 e:back
+ snibbet smug| Good evening.
odo shock! [cu]| We're at the bottom of the *SEA!*
> 1.8 gate13 | c:snibbet flat @800,470 s2 act:float; p:dome @800,470 s.64
+ snibbet flat| I've got a *hat* for it.
@music sneak
@cast snibbet smug, griz shock, odo shock, hedda think
snibbet neutral [med]| All fines are paid to the owners of the names. These owners have never been in to *collect*. So it's been piling up.
griz shock [cu]| We've got an *account?*
@snd coin coin@.2 coin@.4 coin@.6 coin@.8
> 6 burst | c:snibbet sparkle @800,890 s2.2 act:cheer; p:coin @240,-60 s1 > @240,760 s1 e:bounce d:0-.3; p:coin @440,-60 s1 > @440,800 s1 e:bounce d:.05-.4; p:coin @1150,-60 s1 > @1150,780 s1 e:bounce d:.1-.45; p:coin @1350,-60 s1 > @1350,760 s1 e:bounce d:.15-.5; p:"396" @800,120 s1.3 o0 > o1 d:.7-.8
+ snibbet sparkle| Four years. Everyone in the world, forgetting four little letters. It comes to... *three hundred and ninety-six crowns*.
@music -
hedda blank [cu]| We're four *short*.
. 1.6 [wide]
> 3 gate13 | c:griz neutral @230,890 s1.5; c:hedda flat @500,890 s1.7; c:odo think @800,890 s1.8 act:look; c:lutz sick @1100,890 s1.75; c:anselm soft @1380,890 s1.5
+ | Then, one at a time, they all looked at *me*.
odo think [cu]| Oh.
@music rise
hedda soft [med]| Odo. You know what you have to do.
. 1.6 [xcu:odo flat]
> 2 spot [low zoom:1.3] | c:odo flat @800,890 s2.05 pose:limp@0,fists@.4
@music hero
@snd hit
> 2.2 lines [shake] | odo shout @800,450 s1.6 pose:fists2
+ odo shout!| *MIDNIGHT!*
@snd hit
> 2.2 redburst [shake] | odo shout @800,450 s1.9 pose:up2
+ odo shout!| *BAZAAR!*
@snd dun
!! snibbet cry | NO LITTLE LETTERS
snibbet cry [cu sparkle]| That'll be... that'll be *four crowns*.
@music sneak
odo flat [cu]| I've got exactly four crowns.
@cast odo flat, lutz sparkle, hedda flat
lutz sparkle [med]| You had four crowns this whole *time?*
odo flat [cu]| It's the deposit on your *sword*. I took it back to the shop on Tuesday.
!! lutz cry | DESTINY
@music chase
@cast attendant neutral, lutz sick, odo shock, hedda flat
attendant neutral! [med plain]| NOW THE FORM. BLOCK CAPITALS. *CRAYON* IS TRADITIONAL.
lutz sick [cu]| Odo. Odo. She's coming *up*.
odo shout! [cu]| *HOLD* IT!
lutz sick [cu]| She's got her *hat* on, Odo.
> 3.2 paper | p:form @500,470 s2.4 r-4; p:crayon @760,420 s1.8 act:shake; p:"HOW_IMPENDING?" @1130,260 s.6; p:"NEVER" @1130,440 s1 r-5 o0 > o1 d:.4-.5
+ odo shout| "How impending is the doom?" *NEVER!*
@snd burp
# hic
> 1.6 fire [wy:66] | c:lutz sick @800,890 s2.1 act:shake pose:mouth2; p:light @850,330 s.5 > @300,100 s1.4
> 3.4 paper | p:form @500,470 s2.4 r3; p:crayon @760,520 s1.8 act:shake; p:"FULL_OF_MOON?" @1130,260 s.6; p:"DEFINE_FULL" @1130,440 s.75 r-5 o0 > o1 d:.4-.5
+ odo horror| "Is the applicant presently full of *moon?*"
@snd creak rumble@.4
> 1.8 gate13 [quake zoom:1.3] |
> 3.2 lines | p:form @500,470 s2.4 r-2; p:crayon @760,560 s1.8 act:shake; p:"DID_A_GROWN-UP" @1130,240 s.6; p:"HELP_YOU?" @1130,340 s.6; p:"NO" @1130,540 s1.4 r-8 o0 > o1 d:.5-.6
+ hedda shout| "Did a grown-up help you with this form?"
@music -
hedda neutral~ [cu]| Wait. Give me the crayon. I just want to check something.
> 3.6 spot | c:hedda smug @800,890 s2.05 act:write
+ | She turned it over, and wrote for a moment on the *back*. I thought nothing of it.
@snd stamp
# THUNK
> 1.4 redburst [quake] | p:form @800,470 s3
attendant smile! [med plain]| *APPROVED.*
@snd creak
@music awe
> 4.6 gate13 [out:1.4] |
+ | The door shut. It did it slowly, with a sort of sigh, like somebody who's been told the party's *off*.
attendant cry [cu]| WILL YOU COME *BACK?*
@cast griz grin, attendant cry, anselm smile
griz grin [med]| Mate. We'll come back *Thursday*.
@music -
!! lutz horror | NOW
> 1.6 abyss [shake] | c:odo shock @400,890 s1.9 act:reach; c:hedda shock @1200,890 s1.85 flip act:reach; c:lutz horror @800,890 s2 act:shake pose:mouth2
+ odo shout!| EVERYBODY *LET GO* OF HIM!
@snd boom burp@.1
# BLOOOORP
> 1.6 white [quake] | c:lutz horror @800,890 s2 act:flail
@trans white
@music rise
> 9 sea [rise still] |
+ | She came up out of the sea all at once. *All* of her.
+ | You could see every wave there was. You could see the boats, and the gulls, and Celestara, with all its windows lit.
> 6 sea [still] | p:celestara @330,250 s.8; p:glove @330,205 s.16 act:wave
+ | And there was a balcony, with one small white glove on it. It was *mostly wrist*.
> 5 sea [still] | c:hedda soft @330,890 s1.4 pose:clasp; c:lutz sleepy @570,890 s1.4 pose:belly; c:odo soft @810,890 s1.4 pose:limp; c:griz soft @1050,890 s1.2 pose:limp; c:anselm soft @1300,890 s1.2 pose:steeple
+ | None of us made a joke for nearly a minute. It's the longest we've ever gone.
> 5 sea [still] | ione soft @800,440 s1.4 o.2 pose:clasp > o1
+ ione soft| ...There you are, Gran.
> 4 sea | odo soft @460,440 s1.3 pose:wave; ione cry @1140,440 s1.3 flip pose:chest
+ odo soft| Hello, Ione.
+ ione cry| Hello, *Odo*.
@music -
@bg sea
@cast hedda think, odo think, lutz smile, ione neutral
hedda think [med]| Is she... supposed to be that *colour?*
. 1 [wide]
odo think [cu]| It might be the light.
lutz smile [cu]| She smells of *pie*, as well.
odo flat [med]| I think that's the punch.
lutz soft [cu sparkle]| Better out than in.
@music waltz
ione think [med]| You know, I think she looks well.
ione smile [cu]| She looks *very* well. She looks as if she's been *out*.
`,
next: `
@music march
> 2.4 hall2 | c:vorn shout @800,900 s2.2
+ vorn shout!| COURT IS IN *SESSION!*
> 2.6 grey | crake flat @800,440 s1.5
+ crake flat| I'm obliged to *revise* the mark.
> 3.2 sparkle | c:odo sparkle @560,870 s2; c:sere smile @1040,870 s2
+ odo sparkle| Next time. I'm going to *ask* her.
@card Episode 12: Final Marks | Bring a handkerchief. A clean one.
` });

EPISODES.push({ n: 12, voice: 1, title: 'Final Marks', about: "A trial. A verdict. A form that nobody read. And one question, asked in front of four hundred people.",
thumb: 'landed | sere smile @1100,440 s1.4; odo sparkle @480,440 s1.4',
edbg: 'cellar', credits: [['Her hand', 'Itself. The left one.'], ['The gutters', 'Held'], ['The third moon', '© Hedda Brandt'], ['Thank you for watching', 'Four crowns']],
script: `
@bg landed
@music awe
> 7 landed [zoom:1.1] | p:celestara @800,-300 s1 o0 > @800,-300 s1 o0
+ | Celestara landed on the front lawn at ten past four in the morning. It did it quite gently. It got the *flowerbeds*.
@music march
@snd dun
> 4 hall2 | c:vorn shout @800,890 s1.75 pose:fistup act:nod
+ | At nine o'clock, they put us on trial.
@bg hall2
@cast vorn shout, odo sick, lutz grin
vorn shout! [med]| COURT IS IN SESSION! I'VE ALWAYS WANTED TO SAY THAT! COURT IS IN *SESSION!*
@wear phil barrel
> 2.6 burst | phil/barrel grin @800,440 s1.4 pose:chest@0,flick@.5
+ phil grin| For the prosecution: *Phil*.
odo shock [cu]| Phil, you're in a *barrel*.
phil sparkle! [cu sparkle]| I know! It's *BRILLIANT!* Why does nobody up there *TELL* you?
phil neutral [med]| Charges. One count of drinking a moon. One count of drinking a *lady*. And one count of not asking if anybody else wanted some.
vorn shout! [cu]| HOW DO YOU *PLEAD?*
@music -
. 1.4 crickets [two:odo]
!! odo shout, lutz shout | HE DID IT
@op
@bg hall2
@music march
@cast phil/barrel laugh, vorn cry, odo flat
phil laugh [med]| They're *so good* at that.
phil neutral [cu]| I call Ione of the Lunari. In your own words. How much of your grandmother did these men *drink?*
@cast ione smile, odo flat, phil/barrel think
ione smile [med]| Before I answer that, I'd like to correct the record. It wasn't four people who drank from that bowl. It was *five*.
odo think [cu]| Who was the...
. 1.2 [xcu:ione]
ione smile [cu]| I had two glasses.
@snd crash
!! odo shock, phil/barrel shock, ione smile | TWO?
> 5 roof2 [sepia] | ione drunk @760,440 s1.4 act:sway has:mug h1.4 pose:show@0,mouth@.55,show@.8
+ ione soft| It was the *ninth toast*. She was looking up at me out of the punch. And I heard her say, quite clearly, "Oh, go *on*".
@snd knock knock@.7
# KNOCK KNOCK
> 1.8 hall2 [shake] | c:odo shock @600,890 s1.95; c:lutz shock @1000,890 s1.95
@music awe
> 4.4 hall2 [zoom:1.1] | solari sleepy @800,1300 s1.6 > @800,470 s1.6 e:out
+ solari sleepy| Would you mind keeping it *down?*
!! vorn shock | THE MOON IS IN THE FLOWERBEDS
@bg hall2
@cast solari sleepy, vorn shock, odo shock, ione smile
solari flat [med]| Not so *loud*. I've got a head like a *planet*.
@music waltz
solari flat [cu]| Four thousand years I've gone round that sky. Do you know what's up there? *Nothing*. Two other moons, and one of them's *religious*.
solari smile [cu]| And then some lovely boy picks me up, and there's *singing*, and there's a *duck*...
solari laugh [med]| Best night I've ever had. I saw a man lose an argument to a *barrel!*
odo flat [cu]| I *won* that.
solari wink [cu]| You didn't, love.
solari sleepy [med]| No charges. I'll pop the school back up when I've had a lie-down. Same time next *Thursday?*
@music party
vorn shout! [cu burst]| CASE *DISMISSED!* OH, I WANTED TO SAY THAT AS WELL!
@snd cheer
> 3.4 burst | c:lutz sparkle @540,890 s2 act:cheer; c:odo grin @1060,890 s2 act:cheer; p:star @200,250 s1.4 act:float; p:star @1400,240 s1.4 act:float; p:star @800,150 s1 act:float
+ lutz grin!| We're *FREE!* And we've got the TOP MARK! We're the worst people who ever *LIVED!*
@music -
@snd clink
> 3 void | crake flat @800,440 s1.5
+ crake flat| Not *quite*, dears.
@bg hall2
@cast crake flat, odo smile, lutz grin
@music sneak
crake flat [med]| You were set a crime. You committed it. So far, so good.
crake flat [cu]| And then you put her *back*.
odo smile [cu]| Yes, Professor.
crake flat [med]| On time. With the *paperwork* in order.
odo think [cu]| ...Yes?
@snd pen pen@1 pen@2 pen@3
> 8 paper | p:heart @300,170 s1.4 o0 > o1 d:.02-.1; p:"A_MARRIAGE" @930,170 s.6 o0 > o1 d:.02-.1; p:sock @300,320 s.8 o0 > o1 d:.2-.28; p:"A_DRAGON" @930,320 s.6 o0 > o1 d:.2-.28; p:book @300,470 s.6 o0 > o1 d:.42-.5; p:"A_COLLEAGUE" @930,470 s.6 o0 > o1 d:.42-.5
+ crake flat| You also mended a marriage. Cheered up a dragon. *Published* a colleague.
+ crake flat| And prevented the end of the *world*.
odo horror! [cu]| Professor, I can *EXPLAIN*
@music -
crake flat [cu]| I'm obliged to *revise* the mark. What you two have done...
. 1.4 [xcu:crake]
crake flat [cu gray]| ...is *perfectly decent*.
@snd bad crash@.2
!! odo horror, lutz horror | PERFECTLY DECENT
vorn cry! [cu rain]| NOT IN FRONT OF THE *PARENTS!*
@snd stamp
> 4.4 spot | p:"PERFECTLY" @800,360 s1.3 r-8; p:"DECENT" @800,520 s1.3 r-8
+ | Nobody has ever scored that low at Veyrholt. They had to order a new *stamp*.
@eye crake flat, solari wink
@bg hall2
@music sneak
@cast crake flat, hedda flat, odo cry
| I looked at Hedda. I thought she'd be *pleased*. She was looking out of the window at the moon.
hedda flat [med]| Professor. Before you close the book. I'd like to hand something in.
crake flat [cu]| It's a little late in the term, Miss Brandt.
hedda flat [cu]| It's a *form*.
@snd shing
> 4.4 spot | p:form @800,470 s2.8 r-4 > r-1
+ | It was in crayon. It was *beautifully* in crayon.
hedda smug [med]| There was space on the back. *Name number seven*.
odo think [cu]| Name number...
hedda evil [cu gloom]| If you look at the moon, there's a small mark now. Lower right.
@music -
> 5 night [zoom:1.5] | p:moon @800,430 s1.35; p:tm @985,585 s1.1
+ | It was there, all right. It was about nine miles *wide*.
. 1.2 wind [cu:odo horror]
@snd hit
!! odo horror, lutz horror, griz horror | ™
@bg hall2
@cast snibbet shock, hedda evil, crake flat
@music rise
snibbet shock [med]| She's registered the *moon*.
snibbet cry [cu sparkle]| Every poem. Every *song*. Every couple on every *bridge*. "Look, darling, the moon." Four crowns. *FOUR CROWNS*. *For ever*.
hedda evil [cu fire]| Five. I put it *up*.
> 3 hall2 | ione shock @800,440 s1.4 pose:chest
+ ione shock| But... Hedda. That's my *grandmother*.
hedda flat [med]| She gets ten per cent. I went to see her at six o'clock this morning. She wants a *holiday*.
@music -
@snd wind
> 7 night [pan:r] | c:derek soft @500,890 s1.8 act:sway; c:pim soft @760,890 s1.7 act:sway flip; p:heart @640,200 s.7 act:pulse; p:moon @1200,300 s.7; p:tm @1285,385 s.6; p:"-5" @1000,560 s.9 o0 > @1000,420 s.9 o1 d:.5-.8
+ | Everyone who'd ever be in love outdoors, from now until the end of time, would owe money to *Hedda Brandt*.
@bg hall2
@cast crake flat, hedda flat, odo blank
> 4.6 hall2 [zoom:1.2] | crake flat @760,440 s1.4 has:form h.75 pose:show
+ | Professor Crake looked at the form. She turned it over. She read the *back*.
> 2.6 void | crake flat @800,440 s1.4
+ | She put down her cup.
@horrid Absolutely horrid, darling.
@bg hall2
@cast hedda blank, crake flat, vorn blank
. 1.8 [cu:hedda]
hedda blank~ [cu]| ...hk.
. 1 [xcu:hedda]
@snd boom crash@.3 cheer@.2
!! hedda laugh | HRAAAAH HA HA HA HA HA
@music party
@snd glass crash@.4 glass@.8
> 2.6 burst [quake] | c:hedda laugh @800,890 s2.05 pose:belly act:shake; p:ice @300,400 s.5 > @100,900 s.5 r300 e:in; p:ice @500,200 s.4 > @380,900 s.4 r-300 e:in; p:ice @1100,240 s.5 > @1230,900 s.5 r260 e:in; p:ice @1330,420 s.4 > @1500,900 s.4 r-200 e:in
+ | Every window in the building went. Celestara moved a foot to the *left*.
vorn cry! [cu rain]| THAT'S A *WAR MACHINE!* THAT'S MY *GIRL!*
@music waltz
@cast hedda soft, odo smile
hedda soft [med]| Odo. You said I should do it more.
odo smile [cu]| I said not *indoors*.
| She'd got glass in her hair, and she was still laughing a bit, in small dangerous hiccups. I'd never seen anybody so *happy*.
@music -
@cast crake flat, odo think
crake flat [med]| Oh, and Mr Kessling. I'll have that *back* now.
. 1.2 [cu:odo]
@snd shing
> 3.6 spot | p:shoe @800,480 s2.6 r-8 > r4
+ | It fitted her. Of course it did.
odo blank [cu]| The woman in the cellar. Cheating at *cards*. That was *you*.
crake flat [cu]| I founded the Society, dear. Somebody had to teach them when to *leave*.
odo think [med]| You said you'd heard that mark given once before. Who got it?
crake flat [med]| I did. In my second year.
odo think [cu]| What for?
crake flat [cu]| Oh, it was a long time ago. It was to do with the *fourth* moon.
. 1.2 [two:odo]
odo think [cu]| There isn't a fourth moon.
@snd clink
. 1.4 [xcu:crake]
crake flat [cu gray]| *Quite.*
@trans white
@bg landed
@music waltz
@cast sere think, tongs shock
> 5 landed | c:sere think @800,850 s2 pose:front@0,cheeks@.5; p:crate @800,895 s.8
+ | She was out on the front lawn, on the bottom step of the coach. She'd got one foot in the *air*.
tongs shock! [med]| Your Altitude! That is *GROUND!*
sere think [cu]| Yes. I thought that I'd have a *go*.
@music -
@snd plip
> 4.4 landed [zoom:1.15] | p:crate @640,850 s.9; c:sere think @640,780 s1.95 > @880,890 s1.95 act:walk@0,-@.72 pose:up2@0,clasp@.75 d:.4-.7 e:io
+ | Nine hundred years. And she put her foot down on the grass.
. 1.4 [xcu:sere]
@music waltz
sere shock [cu]| Oh! It's *itchy*.
sere think [med]| Is it always *on?*
@cast sere sparkle, odo soft, tongs shock
odo soft [cu sparkle]| Always.
sere sparkle! [cu sparkle]| Mr Kettle! It's *just* as you said! You don't have to do *ANYTHING!*
sere smile [med]| I must tell you about the gutters. Every window broke. The roof broke. The Elbow Wing fell off. The gutters never *moved*.
!! odo sparkle | THE GUTTERS HELD
> 3.4 sparkle | c:odo soft @420,890 s1.95 has:towel h1 pose:give; sere soft @1160,470 s1.25 flip pose:cheeks
+ odo soft| I brought you something. It's from the Azure Isles™.
tongs flat [cu]| *I'll* take that.
sere soft [cu]| No, Tongs. I think I'd like to *hold* it.
@snd crash
!! tongs horror | HOLD IT
sere sparkle [cu sparkle]| It's got a *picture* on. What does it *do?*
odo soft [two]| It dries things.
sere soft [cu]| What a *good* idea.
@music -
@snd wind
> 7 landed [zoom:1.2] | c:odo soft @580,890 s1.9 pose:front@0,chest@.4,fists@.8; c:sere smile @1010,890 s1.9 flip pose:clasp
+ | There were four hundred people on that lawn. I'd been shot at her, and catapulted at her, and I'd been *baked*.
+ | I thought: say it, Odo. Say it in plain words. She can't possibly get it wrong.
@cast sere smile, odo soft
odo soft [cu]| Odolindir wasn't real. He was me. I'm the gutters, *and* I'm the Elf.
sere think [cu]| *Both?*
odo soft [cu]| Both.
sere soft [cu]| You must be so *tired*.
. 1.4 [two:odo]
@music awe
odo soft [cu sparkle]| Princess Serelune. May I ask for your *hand?*
@music -
!! hedda shock, lutz shock, griz shock | HE ASKED
. 2 wind [two:sere think]
sere think [med]| My hand?
> 4 spot | p:glove @800,560 s2.6
+ | She looked at it. I think it was the first time that anybody had ever brought it up.
. 1.4 [xcu:odo blank]
@music waltz
sere smile [cu sparkle]| Yes. Of *course* you may. I'll have it *sent*.
!! odo sparkle | SHE SAID YES
@music party
@snd cheer cheer@.8
> 3.4 burst | c:odo sparkle @960,560 s1.35 act:sit pose:up2; c:vorn cry @960,900 s1.25 pose:up2; c:griz cry @250,890 s1.55 act:cheer; c:lutz sparkle @590,890 s1.75 act:cheer; c:anselm smile @1350,890 s1.55 act:cheer
+ year shout!| KETTLE! KETTLE! *KETTLE!*
hedda think [cu]| She said that she'd have it *sent*.
odo sparkle! [cu sparkle]| SHE SAID *YES!*
> 2.2 burst | c:phil/barrel grin @800,890 s2.1 act:cheer
+ phil grin!| Allow six to eight *weeks!*
@music win
@epi hedda laugh | Graduated the same afternoon. First class, with fear. She owns the third moon.
@epi phil/barrel laugh | Left the second year after one hundred and forty years. Runs a pub in a barrel.
@epi ione soft | Visits her grandmother every new moon, when nobody can see either of them.
@epi dagny soft | Married Benedikt again, on the day the divorce came through. The gift shop does a tea towel of it.
@epi umber sparkle | Was published in the spring. Cited once, by a judge.
@epi wyrm smile | Has taken up knitting. The villages have never been so warm, or so nervous.
@epi maud smug | Is running the siege this year. Also running for mayor.
@epi attendant smile | Has regulars.
@epi tongs cry | Is learning to let go.
@epi sere sparkle | Has had a square yard of ground put in upstairs. It hasn't let her down yet.
@epi lutz sparkle | Returned the scabbard four months late. Told them that Odo would pay.
@trans fade
@bg cellar
@music night
@cast lutz grin, odo/barrel smile, hedda flat, griz smile
| I stayed. You can't throw a man out of the bottom of the class. There isn't anywhere *under* it.
hedda flat [med]| I'm not here. I'm in the library. This is a *wall*.
| It took seven weeks. It came on a Friday.
@snd flap flap@.4 flap@.8
> 5 cellar | p:parcel @800,-100 s1.8 > @800,520 s1.8 e:io d:0-.6; p:pigeon @560,-200 s1.2 > @560,360 s1.2 e:io d:0-.6 act:flap; p:pigeon @1040,-200 s1.2 > @1040,360 s1.2 flip e:io d:0-.6 act:flap; p:pigeon @690,-280 s1.1 > @690,290 s1.1 e:io d:0-.6 act:flap; p:pigeon @910,-280 s1.1 > @910,290 s1.1 flip e:io d:0-.6 act:flap
+ | It was flat, and wrapped in gold paper. It took four pigeons, and one of them was *crying*.
@music -
odo shock [cu]| It's from *her*.
. 1.4 [two:lutz shock]
@music waltz
> 3.6 sparkle | sere soft @800,440 s1.4 has:pen2 pose:front
+ sere soft| "Dear Odo Kessling."
!! odo/barrel sparkle | SHE GOT IT RIGHT
hedda flat [cu]| She got it off the *invoice*.
> 4.4 sparkle | sere smile @800,440 s1.4 pose:cheeks@0,chest@.6
+ sere smile| "Thank you for the gutters. You very kindly asked for my hand."
@music -
. 1.4 [xcu:odo]
> 1.8 void | 
+ sere soft| "Here it is."
@photo Enclosed: one (1) hand.
@bg cellar
@cast lutz soft, odo/barrel blank, hedda flat, griz cry
. 2.4 crickets [cu:odo]
[react:odo:blank]| It was a photograph of her *hand*.
. 1.4 [wide]
[react:odo:blank]| It was the left one.
@music sneak
lutz soft [med]| It's a *nice* hand.
hedda flat [cu]| It's a *photograph*.
lutz soft [cu]| You can see *all* of the fingers.
@music sad
> 11 spot | p:cannon @240,300 s.9; p:letter @530,230 s1; p:saucepan @800,230 s1.3; p:treb @1090,270 s.36; p:ear @1330,240 s.8; p:ear @1390,330 s.8 r40; c:odo/barrel blank @800,890 s1.6 act:sit pose:clasp
+ | So that was it. One cannon. One letter. One siege. One trebuchet. Four pastry ears, and forty-one gutters.
+ | And what I had to show for it was *that*.
@music -
odo think [cu]| There's something written on the back.
. 1.6 [xcu:odo]
> 3.4 paper | p:"WARM_REGARDS." @800,430 s1.2 r-3
+ sere soft~| "Warm regards."
. 1.8 [cu:odo soft]
@music waltz
odo soft [cu]| "*Warm.*"
. 1.6 [xcu:odo sparkle]
odo sparkle [cu sparkle]| She didn't have to put "*warm*".
`,
next: `
@music -
@bg gate13
> 3 gate13 | attendant smile @800,460 s1.5
+ attendant smile!| NEXT *TIME?*
. 1.4 [wide]
@snd stamp
@card Episode 13™ | Never impending.
@music party
> 3 cellar | c:griz laugh @560,870 s2.1 act:cheer; c:anselm smile @1040,870 s2.1 act:cheer
+ griz grin!| And then we *LEFT!*
` });
