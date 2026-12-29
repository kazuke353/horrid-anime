/* Episodes 1 to 4 */
EPISODES.push({ n: 1, title: 'Everybody Gets In', about: "Odo Kessling is turned down by the good academy and accepted by the other one. He would like three quiet years. Then he sees a poster about free food.",
thumb: 'hall [zoom:1.1] | c:odo/barrel blank @800,880 s2.3; p:"?" @1230,330 s1.5 r12; p:shoe @1130,700 s1.1 r-14',
credits: [['Barrel supplied by', 'Herring'], ['Lutz\'s petals', 'We asked. Nobody knows.']],
script: `
@bg hall
@music march
@cast vorn
vorn shout! [wide]| GOOD MORNING, MAGGOTS.
vorn shout [med]| THIS IS THE MAGICAL ACADEMY VEYRHOLT. WE TAKE SOFT YOUNG PEOPLE...
vorn shout! [fire cu]| AND WE TURN THEM INTO KILLING WAR MACHINES!
vorn neutral [med]| SOME OF YOU ARE THINKING, "HEADMASTER, YOU ARE AN *ACTUAL* WAR MACHINE."
vorn [wide]| CORRECT. I WAS BOUGHT AS A VISUAL AID.
vorn cry [cu]| AND LOOK AT ME NOW. A PENSION AND EVERYTHING.
vorn shout! [med]| THE FIRST STUDENT THROUGH THE GATE ADDRESSES THE YEAR! WHERE IS KESSLING, ODO?
@music -
> 2.2 hall [zoom:1.6] | c:odo/barrel blank @800,800 s1; p:shoe @865,690 s.45
+ | Four hundred people turned round.
@cast odo/barrel blank
| This is me. The barrel is not mine.
> 1.8 paper | p:shoe @800,480 s2.4 r-8 > r6
+ | Neither is the shoe.
odo flat [med]| Good morning. My name is Odo Kessling, and I can explain.
^ He cannot explain.
. 1.5 crickets [cu]
@cast odo/barrel blank, lutz/flag sparkle
lutz sparkle [wide enter:r]| And I'm with him!
!! odo/barrel horror, lutz/flag sparkle | DON'T TELL THEM THAT
@snd creak
@card Fourteen hours earlier | He was wearing trousers. He had plans.
@op
@wear odo -
@wear lutz -
@music march
> 2.6 gate [out:1.2] | c:odo smile @200,850 s1.15 > @700,850 s1.15 act:walk e:lin
+ odo smile| So this is Veyrholt.
@bg gate
@cast odo
| I should say that I didn't apply to Veyrholt. I applied to Celestara.
> 3.4 up [pan:u] | p:celestara @800,430 s1.15 act:float; p:cloud @250,700 s1.1 > @330,700; p:cloud @1390,260 s.9 > @1330,260
+ | Celestara is the better academy. You can tell because it's in the sky.
> 4.6 garden | ione smile @470,430 s1.15; phil smug @1130,410 s1.15
+ | It's full of Lunari, who are descended from the third moon...
+ | ...and Elves, who are descended from better Elves.
> 2.4 sparkle | odo sparkle @560,460 s1.3; p:form @1150,900 s1 > @1150,480 s1.7 r8 e:back; p:form @1290,980 s1 > @1300,520 s1.6 r16 e:back
+ | I wrote them eleven pages about my hopes. They wrote back.
@snd whoosh
> 3.4 sparkle | odo smile @800,470 s1.5; p:letter @1800,80 s1 > @800,520 s2.3 r-6 e:back d:0-.2
+ letter soft| Dear applicant. No. Warm regards, Celestara.
> 2.6 grey | odo flat @800,450 s1.7
+ odo flat| "Warm." They didn't have to put "*warm*".
@snd stamp
> 3 redburst | p:letter @800,1200 s2 > @800,470 s3 r4 e:back d:0-.2; p:"DEAR_(NAME)" @800,330 s.2 > s1.05 r-4 e:back d:.2-.35; p:"YOU_ARE_IN" @800,640 s.2 > s1.2 r-4 e:back d:.45-.6
+ | Veyrholt's letter came the same afternoon.
@bg gate
@cast odo, guard flat
odo think [wide]| Excuse me. Where do I sit the entrance exam?
guard flat [med]| This is the entrance.
odo neutral [two]| And the exam?
guard flat [med]| You came in through it. Well done.
odo flat [cu]| That's the *whole test?*
guard think [two]| There's a second part. Have you got a pulse?
odo blank [cu]| Yes.
guard smug [cu]| Ooh. *Honours.*
. .9 bell [cu:odo]
| I had just been overqualified for something. I felt sick.
| And then I saw him.
@music waltz
@snd harp
> 4.8 pinkburst [zoom:1.15] | lutz sparkle @800,450 s1.7; p:leaf @200,-60 s.4 > @420,960 r300 e:lin; p:heart @1300,-160 s.4 > @1180,980 r200 e:lin; p:heart @330,-260 s.3 > @240,960 r-260 e:lin; p:leaf @1000,-400 s.4 > @1400,980 r500 e:lin
+ | He was standing in the evening sun as if somebody had commissioned him.
> 2.6 gate | c:lutz smug @800,860 s2.1; p:leaf @400,-60 s.5 > @520,960 r300 e:lin; p:leaf @1200,-160 s.5 > @1080,980 r200 e:lin; p:heart @630,-360 s.4 > @540,960 r-260 e:lin; c:odo think @1420,860 s1.2 flip
+ | There were petals. There are no trees at Veyrholt.
@cast odo soft, lutz smile
odo sparkle [two]| He must be the best student here.
lutz smile [cu sparkle]| Hello, friend. Tell me something.
odo sparkle [cu sparkle]| *Anything.*
@music -
lutz neutral [med]| Where are the toilets? I've been holding this since Tuesday.
# CRASH
. 1.1 [cu:odo gray]
!! odo blank | IT TALKED
@music march
@epi lutz smug | Lutz Amberger. Chosen One. It is not known who chose him, or whether they've been told.
@cast odo flat, lutz grin
odo flat [two]| Chosen for *what?*
lutz think [med]| It doesn't say. Look. "A golden youth shall come to Veyrholt, and by his deed the heavens shall be..."
odo think| Shall be what?
> 2.6 burst | p:scroll @800,430 s3 r-3 > r2; p:bottle @1260,900 s1 > @1240,480 s2 r12 e:back
+ lutz neutral| Then it's an advert for cough syrup. I've got the free version.
odo flat [two]| And the sword?
@snd shing
> 2.2 sparkle | lutz smug @640,450 s1.5; p:sword @1230,1300 s1 > @1230,430 s1.7 r10 e:out d:0-.4
+ lutz smug| This is Destiny. She chose me.
^ The tag says HARKEN & SONS, COSTUME HIRE. RETURN BY FRIDAY.
> 2.6 grey [zoom:1.3] | p:sword @800,640 s2.6 r10; odo flat @330,520 s1
+ | I decided to do three years here, quietly, and never speak to him again.
@snd flap
> 2.2 spot [zoom:1.2] | p:poster @800,430 s1.4 r-2
+ | On the wall inside the gate, there was a poster.
> 3.4 fair [sepia] | c:mayor think @620,840 s1.7; c:odo smile @1000,840 s1.3
+ | Before I left home, my mother told me never to go down into a cellar.
. .8 [cu:odo]
!! odo sparkle, lutz sparkle | FREE FOOD
> 1.4 gate | c:odo sparkle @400,850 s1.5 > @2000,850 s1.5 act:run e:in; c:lutz sparkle @160,850 s1.5 > @1760,850 s1.5 act:run e:in
@eye odo sparkle, lutz sparkle
@bg cellar
@music party
@cast griz grin, anselm smile
griz shout! [cu]| FRESHERS!
anselm smile [med]| Be welcome. Be seated. Not *that* stool, it's won fights.
@cast odo, griz grin, anselm smile, lutz
odo neutral [wide]| Hello. We're only here for the food.
griz grin! [med burst]| There's no food!
odo blank [cu]| The poster said...
anselm smile [med]| There are pickles. The rest of the meal is more of a *feeling*.
@epi griz grin | Griz Ostermann, second year. Has never lost a fight. Has never stayed for one, either.
@epi anselm smile | Brother Anselm. Priest of Plim, god of puddles. Plim is about this deep.
@bg cellar
@cast odo think, griz smug, anselm smile, lutz smile
griz smug [med]| Upstairs they teach you forty ways to kill a man.
griz [cu]| Down here we teach you what to do when it turns out he's got a *friend*.
odo think [two]| Which is?
griz grin! [cu burst]| LEAVE!
anselm smile [med]| Tactical withdrawal. Strategic absence. Legging it.
griz laugh [wide]| The Applied Retreat Society has never lost a battle!
odo think| How many have you fought?
. .7 [two:griz]
griz smug [cu]| That's how.
| It was, annoyingly, the first sensible thing anyone had said to me all day.
odo smile [med]| That's very interesting. But I don't really drink.
griz shout!| HE SAID YES!
| I have gone back over that sentence many times. I can't find the yes.
@snd clink clink@.3 clink@.6
> 3 spot | p:mug @480,1200 s1 > @480,560 s2 e:back d:0-.2; p:mug @800,1200 s1 > @800,560 s2 e:back d:.1-.3; p:mug @1120,1200 s1 > @1120,560 s2 e:back d:.2-.4
+ anselm smile| Three mugs. One of them is water. We're not *animals*.
# GLUG
> 1.8 burst [shake] | c:lutz grin @520,850 s2 act:drink; c:odo sick @1080,850 s2 act:drink
odo sick [cu]| Which one was the water?
lutz drunk [cu]| There was *water?*
@tone sepia
| Here is everything I remember about the next four hours, in order.
> 2.8 pinkburst | p:duck @800,430 s3.2 act:wave; p:"QUACK" @1210,180 s.9 r10
+ | A song about a duck. The duck wins.
> 2.8 cellar | c:lutz drunk @620,860 s1.9 act:point; p:stand @1130,560 s1.2
+ | Lutz, explaining destiny to a coat stand.
> 3 cellar [low] | crake smug @1080,440 s1.2; c:odo drunk @420,860 s1.7; p:shoe @760,560 s1.1 > @560,640 s1 ~120
+ | A woman in a very fine coat. She gave me a shoe to look after. I took this seriously.
> 2.6 burst | c:odo angry @560,860 s1.9 act:point; p:barrel @1080,660 s2.2 act:shake
+ odo drunk| And ANOTHER thing!
+ | An argument with a barrel. I won.
> 2 sparkle | c:odo/barrel smug @800,860 s2.3; p:crown @800,140 s1 act:float
+ | Climbing into the barrel, as its owner.
@tone -
@wear odo barrel
@wear lutz flag
@cast griz laugh, odo drunk, lutz drunk, anselm smile
lutz drunk [wide]| This is the best night of my life. I don't know any of your names.
odo drunk [two]| You're not so bad. You're an *idiot*, but you're not so bad.
lutz cry [cu]| That's the nicest thing anyone's said to me in this *flag*.
@music -
@snd creak
# CREEEAK
. 1.3 [wide]
> 1.6 [zoom:1.3] | c:hedda flat @800,870 s1.9; p:book @960,640 s.75
@cast hedda flat
hedda flat~ [med]| Excuse me. The sign upstairs said this was the *library*.
. 1.6 crickets [cu]
@cast odo blank, hedda flat, lutz blank
odo shock [wide]| This isn't what it looks like.
hedda flat [cu]| What does it look like?
> 3.4 cellar [pan:d zoom:1.2] | odo/barrel blank @800,300 s1.5; p:"HERRING" @800,800 s.8
+ | I looked down. It looked like a naked man in a barrel, holding a ladle.
odo flat [cu]| ...It's what it looks like.
odo smile [two]| Odo Kessling. First year.
hedda flat [cu]| No.
!! odo shout, lutz shout | HE DID IT!
> 1.6 inkburst | c:odo/barrel shout @560,860 s2.1 act:point; c:lutz/flag shout @1060,860 s2.1 act:point flip
@cast hedda flat
hedda flat [med]| My name is Hedda Brandt. I'm going to be the best student this academy has ever had.
hedda [cu]| I will never speak to either of you. If anybody asks about tonight, I walked into a *wall*.
# SLAM
@snd hit
. .9 [wide shake]
@cast griz laugh, odo drunk, lutz drunk, anselm smile
lutz drunk [two]| She likes you.
@music party
griz laugh! [cu]| ONE MORE!
@card It was not one more.
@bg hall
@music -
@cast odo/barrel blank, vorn, lutz/flag smile
| So. That's how I came to be standing here.
vorn neutral [cu]| NO ARMOUR.
vorn [cu]| NO WEAPON.
vorn cry [cu rain]| *NO SHAME.*
@music hero
vorn shout! [cu]| THIS MAN HAS NOTHING LEFT TO LOSE!
vorn cry! [med burst]| THIS IS THE FIRST REAL SOLDIER I HAVE SEEN IN THIRTY YEARS!
@snd cheer
> 2 burst [shake] | c:odo/barrel horror @800,860 s2; p:star @200,-100 s1 > @300,900 r400 e:lin; p:star @1300,-200 s1 > @1240,900 r-400 e:lin; p:star @500,-300 s1.2 > @420,900 r300 e:lin; p:heart @1050,-100 s.8 > @1100,900 r100 e:lin
+ year laugh!| WAAAAAH!
!! odo/barrel horror | THEY'RE CLAPPING
| And that is how I was made class representative.
@wear odo -
@wear lutz -
@music sneak
@trans fade
> 3.2 hall [zoom:1.12] | crake flat @800,430 s1.35
+ | First lecture. A woman walked in with a cup of tea. The room went cold, and then it apologised.
@cast crake flat
crake flat [med]| Good morning, darlings. I am Professor Ottoline Crake. I hold the Chair of Applied Atrocities.
crake [cu]| I've held it since the last man let go.
@cast crake flat, hedda flat
hedda flat [two]| Professor. How are we marked?
crake flat [med]| There are three marks, dear. *Regrettable. Unpleasant. Ghastly.* "Ghastly" is a pass.
hedda think [cu]| Is there anything above ghastly?
@music -
@snd clink@.2
. 1.3 [cu:crake still]
crake flat [cu]| There is one. You would know it if you heard it.
@music sneak
crake [wide]| Miss Brandt. Show us something.
> 2.6 hall | p:model @800,620 s1.9; c:hedda flat @1330,860 s1.4
+ | She'd made a model village. It had tiny window boxes.
hedda flat~ [xcu]| *Sorry.*
# FWOOOM
> 1.2 fire [shake] | p:model @800,560 s2.2 > @800,520 s2.6 act:shake
@snd wind
> 2.6 grey | p:ash @800,480 s2.6
+ | The ash fell in the shape of a word.
@cast crake flat, hedda flat
crake flat [med]| Unpleasant.
hedda blank~ [cu]| ...*Unpleasant.*
@cast odo shock, crake flat, lutz grin
crake flat [two]| Mr Kessling. Your atrocity, please.
odo shock [med]| I haven't done one.
> 1.6 [sepia] | c:odo/barrel blank @800,860 s2
crake flat [cu]| Haven't you? Regrettable.
crake [wide]| Now. On Friday, some of Celestara are coming down to have a look at us. The Headmaster likes to put on a display.
crake [med]| He'll need two volunteers. Somebody *expendable*.
!! odo evil, lutz evil | HE'LL DO IT!
crake flat [med]| How quick you are. Both of you, then. Have a light breakfast.
odo shock [cu]| What's the display?
@snd clink@.1
crake flat [cu]| It depends on the wind, dear.
. 1.2 wind [two:odo]
`,
next: `
@music march
> 2.6 yard | p:cannon @800,560 s2.2; c:lutz grin @1370,860 s1.4 act:cheer
+ odo flat| Next time. They put me in a cannon.
> 2.4 coach | p:heart @1200,260 s.4 > s1.4 act:pulse
+ odo sparkle| Also there's a hand.
> 2.6 pinkburst | c:odo sparkle @540,860 s1.9 act:sway; c:hedda flat @1080,860 s1.8
+ hedda flat| It is *just* a hand.
@card Episode 2: Friendship Day | It is not a holiday. It is a warning.
` });

EPISODES.push({ n: 2, title: 'Friendship Day', about: "The other academy comes down for a visit. Odo sees a hand, and it ruins him. He is then fired out of a cannon at the rest of her.",
thumb: 'up | c:odo/barrel sparkle @620,560 s2.4 r14; c:lutz/barrel grin @1130,420 s1.8 r-20; p:trousers @300,300 s1.1 r-30',
credits: [['Gerald', 'Himself'], ['Hand', 'By appointment']],
script: `
@bg yard
@music march
@cast vorn
| Combat class was at six in the morning, so that nobody would be sick on a full stomach.
vorn shout! [cu]| THIS IS A SWORD! IT HAS TWO ENDS!
vorn shout [med]| ONE OF THEM IS *YOUR* PROBLEM, AND THE OTHER ONE IS SOMEBODY ELSE'S!
vorn shout! [cu]| EVERYBODY PAIR UP WITH A DUMMY!
@cast odo flat, lutz grin
lutz grin [two]| Done.
. .9 [cu:odo]
> 2.6 yard | p:dummy @800,560 s1.9
+ | The practice dummies all had names. Mine was Gerald.
> 2.6 paper | p:dummy @560,560 s1.5; c:odo flat @1040,860 s1.8
+ | He'd been at Veyrholt for eleven years, and his marks were better than mine.
@cast odo, lutz smug
lutz smug [med]| Stand back. Destiny thirsts.
@snd whoosh boing@.5
# BOING
> 1.6 lines [shake] | c:lutz shock @500,860 s1.9 act:point; p:bent @1030,470 s1.5 act:wave
lutz shock [cu]| She's never done that before.
odo think [med]| Lutz, she's got a washing label.
@cast hedda flat, vorn
hedda flat [two]| Finished, Headmaster.
vorn neutral [cu]| ALL SIX?
@snd whine
> 2.6 yard | p:"9_SECONDS" @800,220 s1; p:pie @-200,620 s0 > @1800,360 s1 r900 e:lin; c:hedda flat @800,860 s1.7
+ | All six. That was Big Kev's head. It looked surprised.
hedda think [cu]| May I do seven?
vorn cry [cu rain]| SEVEN'S BEEN *WITHDRAWN*, PET.
hedda evil~ [cu fire]| I know. I've had some ideas for it.
@op
@bg fair
@music march
@cast hedda flat, odo, lutz
| There was bunting up. There had been more bunting, but it had been left alone with the third years.
hedda flat [med]| They'll be here at noon. You're not to touch them. You're not to *lick* them.
hedda [cu]| If one of them asks you a question, you come and fetch me.
lutz think [two]| What if it's an easy question?
hedda flat [cu]| You won't know which ones those are.
@snd whoosh rumble@.3
# WHOOSH
> 2.8 fair | p:cloud @900,-300 s2.6 > @900,520 s2.6 e:out; c:phil smug @780,-450 s1.6 > @780,560 s1.6 e:out; c:ione smile @1020,-430 s1.6 > @1020,580 s1.6 e:out
+ | A cloud came down out of Celestara. It had a staircase on it. They'd brought their own staircase.
@cast odo sparkle, phil smug, ione smile
phil smug [cu sparkle]| Good morning. I am Faelivrin Ysolde Quelathiel-Under-Boughs, ninth of that name, Prefect of the Upper Lawn, Keeper of the Lesser...
> 1 lines | c:lutz grin @-200,860 s2.2 > @800,860 s2.2 act:run e:out
+ lutz grin!| Phil!
@cast lutz grin, phil shock
phil shock [cu inkburst]| *What?*
lutz smile [two]| Nice to meet you, Phil.
phil angry [med]| That is not in *any* sense...
@snd cheer
> 1.5 burst | c:griz laugh @560,860 s2 act:cheer; c:anselm smile @1040,860 s2 act:cheer
+ griz laugh!| MORNING, PHIL!
@epi phil flat | Has been in the second year for one hundred and forty years. One does not *rush* the second year.
@bg fair
@cast ione smile, odo sparkle
ione smile [med]| And I'm Ione. How do you do. What a *brave* building.
odo sparkle [two]| Thank you! I actually applied to Celestara.
ione smile [cu]| Oh, I know. I read the applications. We had yours framed.
odo sparkle! [cu sparkle]| Really? *Framed?*
ione smile [cu sparkle]| In the staff room. When somebody's having a difficult day, we take it in turns.
@snd glass
!! odo blank | WARM REGARDS
> 2.4 grey | c:odo blank @800,860 s2; p:letter @800,-200 s1 > @800,250 s1 r6 e:bounce d:0-.4
+ | She'd said it so kindly. I went to thank her, and found that I was bleeding.
@cast ione smile, odo
ione smile [med]| Do excuse me. I must warn everybody not to look straight at the coach.
odo think [cu]| Why not?
ione [cu]| People get ideas.
@music -
@trans white
> 3.6 coach2 [zoom:1.15] |
+ | It was made of gold. It was slightly bigger than the house I grew up in, and it had better curtains.
> .9 coach2 [out:1.12] |
> 1.4 coach2 [out:1.9] | c:odo blank @330,870 s1.2; c:lutz neutral @560,870 s1.2
+ | One of the curtains moved.
@snd harp
@music waltz
> 4.6 coach [zoom:1.6] |
+ | A hand came out.
+ | It had a white glove on. It waved. It was mostly wrist.
> 3.4 sparkle | p:glove @1130,500 s2 act:wave; odo blank @500,460 s1.4
+ | I'd seen people wave before. At least, I'd thought that was what they were doing.
@bg coach2
@cast odo blank, phil smug, lutz neutral
odo blank [cu]| Who's *that?*
phil smug [med]| That is a hand. You're not cleared for the rest of it.
lutz think [two]| Odo, you've gone a funny colour.
@snd creak doki@.7
. 1.9 [xcu:odo]
@splash sere sparkle | Princess Serelune | Her Serene Altitude
> 3.4 pinkburst | c:odo blank @800,860 s2.2; p:heart @800,300 s.2 > s1.7 act:pulse; p:sandwich @1300,-200 s1 > @1300,1200 s1 r200 e:lin
+ | I'd been in love once before. It was with a sandwich. I'd been wasting the sandwich's time.
!! odo sparkle | OH NO
@eye sere smile, odo sparkle
@bg fair
@cast phil smug, odo sparkle, lutz smile
@music waltz
^ Please do not ask how.
phil smug [med]| The Princess Serelune of Celestara. Her mother was an Elf, and her father was an eclipse.
odo sparkle [cu]| How old is she?
phil flat [med]| Two hundred and six. She's considered *sensible*.
odo sparkle [two]| And has she got a... is there a Mr...
phil shock! [cu]| She has never touched the *GROUND!* Nobody in the family has, for nine hundred years!
> 3.6 fair [pan:d] | c:sere smile @800,520 s1.6; p:"CARPET" @800,600 s.55; p:"CARPET" @800,670 s.6; c:griz flat @470,890 s1; c:anselm smile @690,890 s1; c:griz flat @910,890 s1; c:anselm smile @1130,890 s1
+ | She was standing on a carpet. The carpet was on another carpet. That one was on four men.
phil flat [med]| One does not speak to her first. One does not hand her things.
phil evil [cu]| And one does *not* take her photograph. It's *treason*.
odo think [two]| So there aren't any photographs?
phil flat~ [cu]| A man once got an elbow. By accident. They named a *wing* after him.
@snd whoosh
> 2.4 fair | c:tongs flat @1100,870 s1.7; p:tongs @860,560 s1.1 r38
+ tongs flat| Her Serene Altitude will now perceive the school.
@epi tongs flat | If you wish to give the Princess something, you give it to the tongs, and the tongs give it to her. It's hereditary.
@cast tongs, sere smile, vorn
sere smile [cu]| Good morning, everybody. How *brown* it all is. Did you do it yourselves?
vorn shout! [cu]| WELCOME TO VEYRHOLT, MA'AM!
sere sparkle! [cu]| Oh! He *shouted!* Tongs, nobody's ever shouted at me before. Could he do it again?
vorn cry! [med rain]| I'D BE *HONOURED*, MA'AM!
tongs flat [med]| That will do.
@cast odo sparkle, hedda flat, lutz
odo sparkle [cu sparkle]| I'm going to marry her.
hedda flat [cu]| She thinks we're a *colour*.
lutz think [med]| He's got a lot to offer, though. He's got... Odo, what have you got?
odo sparkle [cu]| Nothing.
lutz smile [two]| He's got nothing to hide.
@music chase
@snd gasp
> 1.5 lines | griz grin @800,1300 s1.6 > @800,460 s1.6 e:back
+ griz grin!| DID SOMEBODY SAY HE'S IN LOVE?
@cast odo shock, griz grin, anselm smile
odo shock [med]| Nobody said that.
griz shout! [cu fire]| FIRST LOVE! IN THE SOCIETY! THIS IS BIGGER THAN THE *DUCK!*
anselm smile [med]| Don't you worry, my son. We're going to *help*.
!! odo horror | PLEASE DON'T
@music march
@cast vorn shout, odo, lutz
vorn shout! [med]| AND NOW, THE DISPLAY! TWO VOLUNTEERS WILL SHOW HER ALTITUDE THE SPIRIT OF VEYRHOLT!
odo think~ [two]| Sir, what *is* the spirit of Veyrholt?
@snd roll
. 1.1 [xcu:vorn]
vorn shout! [cu]| GET IN THE CANNON!
@music hero
> 2.2 yard | p:cannon @800,560 s2.6
+ | I'm told that I was inside before he'd finished the word "cannon".
odo sparkle [cu]| She'll be *watching*.
lutz grin! [med]| Budge up!
@music -
. 1.1 roll [wide]
# BOOOOOM
@snd boom
> 1.3 fire [shake] | p:cannon @440,660 s2.4 r-20; c:odo horror @560,480 s1 > @1900,-260 s1.5 r500 act:fall e:lin; c:lutz sparkle @480,520 s1 > @1600,-300 s1.5 r-500 act:fall e:lin
@trans white
@music awe
> 3.8 up [out:1.3] | c:odo sparkle @300,980 s1.4 > @620,480 s1.6 act:fly e:out; c:lutz grin @800,1080 s1.4 > @1100,400 s1.5 act:fly e:out
+ | I'd like to describe the view. You could see the ocean, and the edge of the desert.
> 3 up [zoom:1.4] | p:glove @800,820 s.35 act:wave
+ | And very far down, and very small, one white glove, going up to shade her eyes.
@bg up
@cast odo sparkle, lutz grin
odo sparkle [cu]| She's looking at me.
lutz grin [two]| She's looking at your *trousers*. They're going the other way.
@snd whine
> 2.6 up | p:trousers @500,300 s1 > @1300,1100 s.8 r500 e:in; p:trousers @1000,200 s1 > @200,1100 s.8 r-600 e:in; c:odo/flag horror @800,520 s1.5 act:fall
+ | It's the speed. It takes them clean off you.
@wear odo barrel
@wear lutz barrel
@music -
@snd slide crash@1.4
> 1.5 chase | c:odo/barrel horror @800,-300 s1.9 r170 > @800,1300 s2.2 r200 act:fall e:in
# CRASH
> 1 inkburst [shake quake] | p:barrel @640,600 s2.2 r-70 act:shake; p:barrel @1060,640 s1.8 r40 act:shake
@bg coach2
@cast odo/barrel blank, sere think, tongs flat
| I came down in a barrel. I don't know who keeps leaving them about.
@music waltz
. 1.3 shing [cu:sere sparkle]
| When I'd got my eyes to line up, she was four feet away. She smelled like the inside of a harp.
| I knew exactly what I was going to say. It was short, and it was about the stars, and it was *good*.
@music -
odo blank [cu]| Hnnn.
. 1.3 crickets [wide]
sere sparkle! [cu]| Oh! You'll have come about the *gutters!*
tongs flat [med]| Your Altitude, I hardly think...
sere smile [med]| He came down from *above*, Tongs. With a *crash*. That's just what they sound like.
sere [cu sparkle]| One of them drips on my balcony all night. What do they call you?
odo sparkle [cu]| Odo Kessling.
@music waltz
sere smile [cu]| Thank you, Mr Kettle.
@snd shing doki@.4
!! odo/barrel sparkle | SHE SAID MY NAME
@cast lutz/barrel flat, odo sparkle
lutz flat [two]| She didn't, though.
odo sparkle [cu sparkle]| She said *a* name.
> 4.6 coach [out:1.2] | c:odo/barrel sparkle @420,880 s1.6 act:cheer; c:lutz/flag flat @1150,880 s1.5
+ | The glove came out again, and waved. I waved back with both hands.
+ | I'd been using them to hold up the barrel.
@snd plip
. .8 [cu:odo gray]
@trans fade
@bg yard
@music sneak
@cast crake flat, hedda flat, odo sparkle
hedda flat [cu]| She thinks you're a *plumber*.
odo sparkle [cu]| She *thinks* of me.
@snd clink@.1
crake flat [med]| You were fired at a head of state, Mr Kessling. In a barrel. Regrettable.
odo sparkle [two]| Thank you, Professor.
crake flat [cu]| That's the *lowest* one, dear.
odo sparkle [cu]| I *know*.
. 1.2 [two:crake]
crake flat [med]| Oh, I see. He's *in love*. Somebody get him some soup.
`,
next: `
@music bazaar
> 2.8 street [scroll:-900] | c:lutz sparkle @1200,870 s1.6 act:walk
+ odo flat| Next time. We are sent out to buy a bowl.
> 2.4 spot | goat flat @800,480 s1.5
+ odo flat| We meet a goat.
> 2.6 burst | c:odo/barrel evil @540,860 s2; c:lutz/barrel horror @1060,860 s2
+ odo evil| It costs slightly more than I had planned.
@card Episode 3: The Midnight Bazaar™ | You owe us four crowns for reading that.
` });

EPISODES.push({ n: 3, title: 'The Midnight Bazaar™', about: "Two men are sent to buy one bowl. By dawn they have the bowl, a carpet with a phobia, and no clothes between them.",
thumb: 'bazaar | void shock @900,430 s1.35 r-82; c:odo/barrel evil @700,440 s1.5; c:lutz/barrel horror @1090,420 s1.5',
credits: [['Legal', 'Snib, Snib and Grackle'], ['The Oracle', 'Played by a goat'], ['The goat', 'Played by the Oracle']],
script: `
@bg hall
@music sneak
@cast crake flat, hedda flat, odo sparkle, lutz
crake flat [wide]| Miss Brandt's plan for the banquet has a hundred and twelve steps. This is week two.
hedda flat [cu]| "Obtain bowl."
crake flat [med]| The last punch bowl was worn into battle. I want somebody expendable to fetch another.
odo sparkle [cu]| I'll go.
@music -
!! lutz shock, hedda shock | HE VOLUNTEERED
> 4.6 pinkburst | sere smile @900,300 s.95; p:bowl @860,740 s1.7; c:odo sparkle @300,880 s1.6
+ odo sparkle| She'll look down into the bowl, and she'll think, "what a nice bowl".
+ odo sparkle| And I'll have been *involved*.
@music sneak
lutz soft [cu]| He's really ill.
crake flat [med]| The Midnight Bazaar™, then. Take a bag. Take the blond one. Don't agree to anything.
hedda evil [cu fire]| If this goes wrong, I'll do the thing with the village. With *you* in it.
@op
@music bazaar
> 6.4 street [scroll:-1500] | p:moon @1300,120 s.3
+ | The Midnight Bazaar™ is a village. People are always surprised by that.
+ | It has streets, and a well, and a school. All of it is for sale. The school has had two offers.
> 3.4 bazaar [zoom:1.2] | c:odo smile @560,870 s1.7 act:walk; c:lutz sparkle @1000,870 s1.7 act:walk
+ | It closes when the last customer has been talked out of his shoes.
@bg bazaar
@cast odo smile, lutz sparkle
lutz sparkle [cu sparkle]| It's beautiful. It smells like a rich man's armpit.
odo smile [two]| So this is the Midnight Bazaar.
@snd whoosh coin@.5
# FWIP
> 1.4 lines | snibbet smug @1700,430 s1.3 > @800,430 s1.5 e:back
+ snibbet smug| That'll be four crowns.
@cast odo shock, snibbet smug, lutz
odo shock [med]| Where did you come from?
@epi snibbet smug | Of Snib, Snib and Grackle, intellectual property. He owns nothing. He just knows who does.
@bg bazaar
@cast odo, snibbet smug, lutz
snibbet smug [med]| It's called The Midnight Bazaar™. You dropped the little letters.
odo flat [two]| You can't *hear* the little letters.
snibbet smug [xcu]| *I* can.
> 4.6 night | p:"THE_VERDANT_EXPANSE™" @800,110 s.7; p:"THE_FROSTSPINE_PEAKS™" @800,260 s.7; p:"THE_AZURE_ISLES™" @800,410 s.7; p:"THE_SUNKEN_ABYSS™" @800,560 s.7
+ snibbet| Every place worth going to is registered. Somebody came in four years ago and did the lot in one night.
odo think [cu]| Who?
snibbet flat [med]| Confidential. Also, I can't read it.
lutz think [cu]| So we can't say "Midnight Bazaar"?
@snd coin
> 1 burst | p:coin @800,420 s3 act:pulse; p:"8" @800,420 s1.4
+ snibbet smug| Eight crowns.
lutz neutral [med]| But what if I only want to talk *about* the Midnight Bazaar?
@snd coin
> 1 burst | p:coin @800,420 s3.6 act:pulse; p:"12" @800,420 s1.5
+ snibbet sparkle| Twelve!
lutz grin! [cu]| Midnight Bazaar Midnight Bazaar Midnight Ba...
@snd coin coin@.2 coin@.4 coin@.6
!! odo shout, snibbet sparkle | STOP HELPING HIM
> 2.2 bazaar | c:snibbet smug @800,900 s2.1 > @800,1500 s2.1 e:in d:.5-.8; p:coin @700,-60 s.8 > @760,700 s.8 e:bounce; p:coin @860,-200 s.8 > @860,720 s.8 e:bounce; p:coin @960,-120 s.8 > @930,690 s.8 e:bounce
+ snibbet smug| The money goes to the owners. I just enjoy my work.
@cast odo flat, lutz smug
odo flat [two]| Right. Punch bowl. We go in, we buy it, we leave. Nobody takes anything off.
lutz smug [cu]| When have I *ever*...
odo flat [cu]| Friday.
@snd bell
> 2.4 bazaar [zoom:1.5] | goat flat @800,480 s1.2
@cast odo flat, goat flat, lutz sparkle
odo flat [two]| The Oracle is a goat.
lutz soft~ [cu]| Shh. She's *concentrating*.
| It had the eyes of something that has seen the end of the world, and found it a bit salty.
lutz soft [med]| O great one. I've got the free version of my prophecy. How do I get the rest?
. 1.3 crickets [cu:goat]
> 3.4 paper | p:"FULL_VERSION:_2_DIGNITY" @800,300 s.86 r-3; p:"GOAT'S_DECISION_IS_FINAL" @800,520 s.72 r2
+ | I had to compliment the goat, in public, on its beard.
odo flat [two:goat]| It's a *very* good beard.
@snd burp
# HWORP
> 1.6 greenburst [shake] | goat flat @560,470 s1.5; p:scroll @700,600 s.4 > @1200,430 s1.4 r14 e:back
@cast odo smile, goat flat, lutz sparkle
lutz sparkle [cu sparkle]| "...and by his deed the heavens shall be *DRUNK!*"
lutz sparkle! [med]| Drunk! The heavens! Everyone's going to have such a good time!
odo smile [cu]| That's a nice way of putting it.
@music -
. 1.7 wind [xcu:goat]
| The goat looked at us for a long while. I thought it was wind.
@eye lutz/barrel horror, odo/barrel evil
@music bazaar
> 2.6 bazaar2 | c:odo neutral @420,870 s1.6 > @1000,870 s1.6 act:walk e:lin; c:lutz smile @160,870 s1.6 > @740,870 s1.6 act:walk e:lin
@bg bazaar2
@cast odo, grubb grin, lutz smile
grubb grin! [cu]| Pies! Lovely pies! Get it in you!
odo think [two]| What's in them?
grubb neutral [med]| Crust.
odo think [cu]| And *inside* the crust?
> 2.4 spot [zoom:1.4] | p:pie @800,520 s3
+ grubb think| More of a question for the crust.
@snd gulp
> 2.6 pinkburst | odo cry @800,450 s1.6; p:pie @1250,560 s1.6
+ odo cry| Oh no. It's *delicious*. What *is* it?
> 1.3 spot | p:lamp @800,560 s2.6 act:shake; p:cloud @800,360 s.2 > @800,250 s1.6
> 3 night | azmo smile @800,900 s.2 > @800,430 s1.35 e:out d:0-.2; p:lamp @800,850 s1.4
+ azmo smile| Thank you for rubbing Azmo. Your rub is important to us.
@cast lutz sparkle, azmo smile, odo flat
lutz sparkle! [cu]| Three wishes!
azmo flat [med]| You're on the *basic* lamp, sir. I can offer you one biscuit.
. 1.2 bell [cu:odo]
> 1.8 sparkle | c:odo cry @800,860 s2; p:"BISCUIT" @800,170 s.9 r-4
+ | It was a good biscuit. I've thought about it a lot since.
@trans fade
@bg tent
@cast odo, sesh smug, lutz
sesh smug [med]| Two Veyrholt boys. Let me get the small chairs.
@epi sesh smug | Miracles, previously owned. Wishes, only slightly used. She likes your ears.
@bg tent
@cast odo, sesh smug, lutz
odo neutral [two]| We'd like a punch bowl, please.
@snd shing
> 3.4 spot | p:bowl @800,470 s2.7
+ | It was gold. It was the size of a bath. It had a dent in it exactly the shape of a face.
sesh soft [med]| For you? One hundred crowns. Or, because I like your ears... twelve garments.
odo think [cu]| *Garments?*
sesh grin [cu]| What would I do with crowns? You can't wear crowns. Well. You *can*. But who has the neck.
@music chase
> 1 burst | odo angry @440,450 s1.3; sesh smug @1160,450 s1.3
+ odo angry!| Four!
> .9 burst | odo angry @400,450 s1.35; sesh laugh @1200,450 s1.35
+ sesh laugh!| Eleven!
> .9 redburst | odo shout @440,450 s1.45; sesh smug @1160,450 s1.45
+ odo shout!| Six and a hat!
> 1.3 redburst | odo shout @400,450 s1.5; sesh grin @1200,450 s1.5
+ sesh grin!| Seven, and I keep the *look on your face!*
@music -
@snd bell
| I got her down to seven garments. I was proud of that for about four seconds.
@cast lutz grin, odo smile, sesh smug
lutz grin [med]| Sorted! I've paid!
odo smile [two]| You have? Thank you, Lutz. That's really...
. .8 [cu:odo]
odo flat [cu]| What with?
lutz grin [cu]| With *yours!*
@snd crash
odo horror [cu gloom]| How many?
lutz smug [med]| All of them. So she'd *respect* us.
. 1.6 wind [xcu:odo]
[react:odo:smile]| I didn't shout. I want that remembered. I only smiled.
odo evil [cu fire]| That's funny. Because I paid her as well.
lutz neutral [med]| Oh, nice. What with?
!! odo evil, lutz horror | GUESS
@snd rip whoosh@.2
> 1.4 burst [shake] | p:trousers @500,900 s1 > @300,-200 s1 r-500; p:trousers @1000,900 s1 > @1300,-200 s1 r500; p:sock @800,900 s1 > @700,-200 s1 r700; p:sock @650,900 s1 > @1000,-250 s1 r-700; p:shoe @900,950 s1 > @500,-200 s1 r400
@wear odo barrel
@wear lutz barrel
@music party
sesh laugh! [cu]| Paid *twice!* What lovely, lovely boys. I'll throw in the barrels.
@cast lutz flat, odo flat
> 2.8 tent | c:lutz/barrel flat @520,870 s2; c:odo/barrel flat @1080,870 s2; p:bowl @800,740 s1
+ | Herring for me. Pickles for him.
odo flat [two]| We have the bowl.
lutz flat [two]| We *do* have the bowl.
odo think [two]| So really, this is a success.
@music -
hedda flat~ [xcu:odo off]| Kessling.
| No. Not *here*. Four thousand people live in this village. It could have been any of them.
> 1.6 inkburst | hedda flat @800,450 s1 > @800,450 s2 e:out
!! hedda flat | IT HAS BEEN ONE WEEK
@cast odo shock, hedda flat, lutz
odo shock! [med]| We got the bowl!
. 1.1 [cu:hedda]
hedda flat [med]| I came to buy napkin rings. I am going to look *only* at napkin rings.
> 1.8 bazaar2 | c:hedda flat @800,870 s1.8 > @2000,870 s1.8 act:walk e:lin
@cast odo flat, sesh smile, lutz
@music bazaar
odo flat [med]| Auntie. Where are our clothes now?
sesh soft [med]| Sold, dear. They're on the laundry lines, going out to the city wall.
sesh grin [cu]| You could catch them. If you could *fly*.
@snd shing
. .8 [cu:odo]
@bg bazaar2
@cast void smile, odo flat, lutz sparkle
void smile [med]| Hello. Hi. Warranty Void. It says so on the label, so it's more or less my name.
void think [cu]| I should tell you before we start that I don't do *heights*.
odo flat [two]| You're a flying carpet.
void flat [med]| I'm aware of that. Thank you. People do *love* to point it out.
odo think [cu]| How high *can* you go?
void think [med]| Physically or emotionally?
odo flat [cu]| Emotionally.
void soft [cu]| About a wardrobe.
!! odo shout, void horror | HIGHER THAN THAT
@music chase
@snd whoosh
> 2.6 bazaar | p:cloud @2200,300 s1.6 > @-600,300 e:lin; void horror @780,640 s1.35 r-82 > @840,600 s1.4 r-86; c:odo/barrel shout @620,590 s1.35 act:point; c:lutz/barrel sparkle @970,585 s1.35
+ void horror!| THIS IS A *SHED!* THIS IS HIGHER THAN A SHED!
@snd whoosh pop@.4 pop@.9
> 2 dash | p:trousers @2000,300 s1.1 > @-300,200 s1.1 r40 e:lin; p:sock @2300,500 s1 > @200,420 s1 r-60 e:lin; void horror @700,620 s1.3 r-84; c:lutz/barrel grin @760,560 s1.4 act:reach
+ lutz grin!| Got one!
@snd crash
# THWAP
> 1.2 inkburst [shake] | c:lutz/barrel shock @800,860 s2.2; p:trousers @810,330 s1.3 r8
> 2.4 bazaar2 [shake] | void horror @800,470 s1.4 r-70 > @860,460 s1.4 r-100; c:odo/barrel horror @640,430 s1.4 act:fall; c:lutz/barrel horror @1000,420 s1.4 act:fall
+ lutz shock| Sorry! Sorry, chimney!
@snd crash rumble
> 1.1 burst [quake] | p:"CRUNCH" @800,430 s2 r-6
@music -
@trans fade
@bg bazaar2
@cast odo/barrel flat, void sparkle, lutz/barrel smile
lutz smile [wide]| Three things! A hat, some trousers, and somebody's *curtain!*
> 3.8 night | c:odo/barrel flat @640,870 s2 act:walk; c:lutz/barrel smile @960,870 s2 act:walk; p:trousers @800,770 s1.3
+ | We shared the trousers. One leg each. It's nine miles home. There's a hill.
void sparkle [cu sparkle]| I went *so* high. There was a moment when I could see over a *wall*.
> 3.4 field0 | void smile @1240,720 s.5 r-84; c:odo/barrel flat @560,860 s1.3 act:walk; c:lutz/barrel smile @800,860 s1.3 act:walk; p:bowl @690,560 s.8
+ | The carpet followed us home. It said it felt safest near the floor, and that I seemed to spend a lot of time there.
@bg hall
@cast hedda flat
@snd stamp stamp@.5
> 2.6 hall | p:bowl @800,560 s2; p:"DO_NOT_TOUCH" @800,250 s.8 r-3
+ | Hedda locked the bowl in her office. Then she locked the lock.
> 2.4 fire | goat flat @800,480 s1.4 > @800,470 s1.8 e:lin
+ | ...I thought it was *wind*.
`,
next: `
@music waltz
> 2.6 sparkle | p:letter @800,430 s3 act:float
+ odo sparkle| Next time. I write her a letter. It is private.
> 2.4 fire | vorn shout @800,450 s1.6; p:letter @1240,560 s1.2
+ vorn shout!| "DEAR PRINCESS!"
> 2 gloom | c:odo horror @800,860 s2.4
+ odo horror| It is *not* private.
@card Episode 4: Dear Princess | Kiss. Kiss. Kiss.
` });

EPISODES.push({ n: 4, title: 'Dear Princess', about: "Odo writes a love letter with the help of his friends. All outgoing post is read aloud at breakfast, for reasons of security.",
thumb: 'hall | vorn cry @800,420 s1.4; p:letter @1230,560 s1.6 r8; c:odo horror @340,870 s1.8',
credits: [['Letter by', 'Odo Kessling'], ['Kisses by', 'Lutz Amberger'], ['Spelling', 'No']],
script: `
@bg yard
@music march
> 2.6 yard | c:odo soft @500,870 s1.9; p:glove @1130,540 s1.6 act:wave
+ | Everywhere I looked, I saw a white glove.
> 2.2 yard | c:odo sparkle @560,870 s1.9 act:reach; p:glove @1000,560 s1.4
+ | Twice it was a glove.
@snd honk hit@.6
> 1.7 yard [shake] | c:odo horror @500,870 s1.9 act:run flip; p:swan @1060,600 s1.7 act:flap
+ | Once it was a goose.
@bg cellar
@music party
@cast odo soft, lutz, griz grin, anselm smile
griz grin! [cu]| What you want is a *LETTER!*
anselm smile [med]| The written word. It's like shouting, but you can say you never did it.
odo soft [med]| I've already written her a letter.
lutz sparkle! [cu]| Read it out!
@music -
odo soft [cu]| "Dear Princess Serelune. Hello."
. 1.6 crickets [wide]
griz think [two]| And?
odo soft [cu]| And that's four days' work.
@music party
griz shout! [cu fire]| WE'LL *HELP!*
!! odo horror | NO
| My friends have never been right about anything, and it has never once slowed them down.
@op
@bg cellar
@music sneak
> 2.4 cellar | p:letter @800,520 s1.6; c:griz laugh @420,870 s1.7; c:lutz sparkle @1190,870 s1.6; c:anselm smile @1430,870 s1.6; c:odo flat @190,870 s1.5
@snd creak
hedda flat~ [xcu]| Your margins are a disgrace.
@cast odo shock, hedda flat, lutz, griz
odo shock [two]| Hedda? I thought you'd walked into a wall.
hedda flat [med]| I *am* the wall. I'm looking for a pencil. I'm not here, and I'm not helping.
hedda [cu]| If you happen to hear something sensible, it came from the brickwork.
@snd pen
> 3 paper | p:letter @800,1100 s1 > @800,480 s2 e:back d:0-.18; p:"I_SAW_YOU_ON_FRIDAY." @800,200 s.66 > s.72 r-2
+ odo soft| "I saw you on Friday. You were like..."
> 1.7 pinkburst | hedda flat @800,440 s1.5
+ hedda flat| The dawn. Say "the dawn".
> 1.8 burst | lutz sparkle @800,440 s1.6
+ lutz sparkle!| A very expensive *fish!*
. .8 [cu:odo]
@snd pen
odo think [two]| "I am..."
> 1.6 pinkburst | hedda think @800,440 s1.5
+ hedda think| "Sincere".
> 2.2 burst | griz grin @800,440 s1.6
+ griz grin!| "Not wearing trousers at the moment!"
odo flat [cu]| Why would I say *that?*
griz smug [cu]| It's *honest*.
@snd pen
> 2.6 sparkle | odo sparkle @800,440 s1.6
+ odo sparkle| "If you let me, I would..."
> 1.4 pinkburst | hedda flat @800,440 s1.5
+ hedda flat| "Write again."
> 2.4 fire | griz shout @500,440 s1.4; lutz grin @1100,440 s1.4
+ griz shout!| "EAT AN ENTIRE SWAN TO IMPRESS YOU!"
@cast odo flat, hedda flat, lutz grin, griz laugh, anselm smile
anselm smile [med]| And always finish with something from the heart.
odo soft [cu]| Yes. What?
anselm smile [cu sparkle]| "Send money."
@music -
. 1.4 crickets [wide]
hedda flat [cu]| I've found my pencil.
@snd hit
. .7 [wide]
odo soft [med]| Anyway. It's private. That's the thing about a letter. It's just her and me.
odo sparkle [cu sparkle]| Nobody else is ever going to see it.
anselm smile [cu]| Nobody at *all*.
@snd dun
@bg hall
@music march
> 3.6 hall [zoom:1.15] | vorn neutral @800,430 s1.3; p:letter @1190,620 s1
+ | Ever since the war, every letter to Celestara gets checked for secrets.
@cast vorn
| It's checked by the Headmaster. At breakfast. *Out loud.*
@eye vorn cry, odo horror
@bg hall
@music march
@cast vorn shout
vorn shout! [cu]| SIT DOWN! EAT YOUR GRUEL! THERE IS *ONE LETTER!*
@music -
!! odo horror | NO
@cast vorn shout, odo horror
vorn shout! [med]| "DEAR PRINCESS SERELUNE."
> 1.6 hall [zoom:1.2] |
+ year smug| Oooooh.
@music waltz
vorn shout! [cu]| "I SAW YOU ON FRIDAY. YOU WERE LIKE..."
vorn shout! [cu lines]| "...A VERY EXPENSIVE *FISH!*"
> 1.8 hall [zoom:1.4] |
+ year shock| *Oooooooh.*
> 1.8 gloom | c:odo cry @800,870 s2.4 > @800,1060 s2.4
vorn shout! [med]| "I AM NOT WEARING TROUSERS AT THE MOMENT."
> 2 hall | griz smug @800,450 s1.4
+ griz smug~| That's *strong*, that is.
@cast vorn shout, hedda flat, lutz smile
hedda flat [cu]| It was going to say "sincere".
vorn shout! [cu fire]| "IF YOU LET ME, I WOULD EAT AN ENTIRE *SWAN* TO IMPRESS YOU!"
> 2 spot | p:swan @800,520 s2.2; p:"!?" @1070,220 s1.1 r8
> 3 hall [pan:d] | c:odo horror @800,880 s1.1
+ | I went under the table. Four hundred people looked under the table.
vorn cry [cu rain]| "PLEASE... *SEND MONEY.*"
vorn cry! [med rain]| "YOURS FOR EVER, ODO KESSLING. KISS. KISS. KISS."
@snd smooch
> 1.5 pinkburst | p:heart @400,430 s.3 > s2 act:pulse d:0-.3; p:heart @800,430 s.2 > s2 act:pulse d:.2-.5; p:heart @1200,430 s.2 > s2 act:pulse d:.4-.7
@cast odo horror, lutz smug
@music -
odo horror! [cu gloom]| I didn't put any *kisses!*
lutz smug [cu]| *I* put the kisses.
. 1.3 [xcu:odo]
@bg hall
@cast vorn cry, odo horror
. 1.3 wind [cu:vorn]
vorn cry [med]| THAT IS THE BRAVEST THING I HAVE EVER READ.
@music hero
vorn cry! [cu]| HE GIVES AWAY HIS POSITION IN THE FIRST *LINE!*
vorn shout! [cu]| SEND IT! SEND IT WITH AN *ESCORT!*
@snd cheer
> 2.4 burst [quake] | c:odo blank @800,860 s2.2; p:cup @330,1100 s1 > @330,380 s1.8 act:wave e:back d:0-.2; p:cup @1270,1100 s1 > @1270,400 s1.8 act:wave e:back d:.05-.25; p:mug @110,1100 s1 > @110,560 s1.6 act:wave e:back d:.1-.3; p:mug @1490,1100 s1 > @1490,560 s1.6 act:wave e:back d:.12-.32
+ year shout!| KETTLE! KETTLE! KETTLE!
!! odo blank | THEY KNOW ABOUT KETTLE
@snd flap flap@.4
> 2.2 up | p:pigeon @200,900 s1.6 > @1300,260 s.8 act:flap; p:letter @260,1000 s.6 > @1330,310 s.32
@trans fade
@bg roof
@music night
@cast odo soft, lutz
> 3.6 roof | c:odo soft @700,880 s1.4; c:lutz neutral @930,880 s1.4
+ | For three nights I sat on the roof, and waited for a pigeon.
lutz think [two]| What if she says no?
odo soft [med]| Then I'll have a letter from her.
lutz think [cu]| What if she says *yes?* Where would you *live?*
@snd coin
. 1.4 [cu:odo]
odo blank [cu]| I hadn't got that far.
@music -
# FLAP
> 1.3 roof [shake] | p:pigeon @1700,100 s1.4 > @800,430 s2.4 act:flap e:out
@cast odo shock, lutz shock
pigeon flat [two]| For a Mr *Kettling*. At the brown school.
@music waltz
@snd harp
> 4.6 pinkburst | sere smile @1130,440 s1.3; p:letter @460,430 s2 r-6 act:float
+ letter smile| Dear Mr Kettling. Thank you for your estimate.
+ letter smile| I read *all* of it, which I'm told is unusual.

. 1 doki [cu:odo sparkle]
> 5 sparkle | sere think @460,440 s1.3; p:trousers @1130,430 s1.5 act:float
+ letter soft| I was interested to learn that you are not wearing trousers at the moment.
+ letter soft| I hope that this won't affect the work.
> 3 sparkle | sere smile @800,440 s1.5
+ letter smile| Please proceed. Serelune, H.S.A.
@snd shing doki@.3
!! odo sparkle, lutz sparkle | "PLEASE PROCEED"
> 2.2 roof [shake] | c:odo sparkle @620,870 s2 act:jump; c:lutz laugh @980,870 s2 act:jump
@cast odo sparkle, hedda flat, lutz
@music sneak
odo sparkle! [cu]| She *read* it. She read *all* of it!
hedda flat [med]| She thinks it's a *quote*. For *guttering*.
odo sparkle! [cu sparkle]| She was *interested to learn!*
> 3.8 paper | p:form @800,430 s2.2 r-4; p:"TO_APPROACH_THE_ROOF" @800,150 s.66
+ hedda flat| There's a permit with it. You fill in both sides, and you wait eleven *years*.
odo think [cu]| That's not so long.
. .9 [cu:hedda]
hedda flat [med]| It's a waste of time, anyway. She'll be at the Practical next week. She gives out the cup.
@music -
odo shock [cu]| She gives out a *cup?*
hedda flat [med]| To whoever takes the village.
@snd doki
odo think~ [xcu]| With her *hands?*
@music hero
> 2.4 fire [zoom:1.5] | odo evil @800,460 s1.5; p:cup @1240,1300 s1 > @1240,480 s1.8 act:float e:back d:0-.3
!! odo evil | I'M GOING TO TAKE THAT VILLAGE
hedda flat [med]| It's a *practical*. It's worth a third of the marks. He didn't even *know* about it.
lutz smile [two:lutz]| What's a village?
`,
next: `
@music march
> 2.6 village | mayor sparkle @800,430 s1.3
+ mayor sparkle!| Next time! You're all going to besiege us, my loves!
> 2.4 village | c:maud angry @800,870 s2.4
+ odo horror| There is a six year old. She has a saucepan.
> 2.2 redburst | p:cake @800,470 s2.8 act:shake
+ hedda flat| Do not eat the *cake*.
@card Episode 5: The Siege of Little Dreading | Refreshments will be provided.
` });
