/* The opening. Twenty-four bars at 168, one cut to a bar, and everybody ends up in a barrel. */
window.EPISODES = [];
Film.opening(`
> 1b inkburst [shake] | c:odo/barrel horror @-160,560 s2 > @1760,420 s2 r760 ~170 act:fall e:lin
> 1b up | p:celestara @1130,390 s.95 > s1.05 act:float; p:cloud @300,900 > @300,-200 e:lin; p:cloud @1400,1100 > @1400,100 e:lin; c:lutz/flag sparkle @470,1250 s1.8 > @560,420 s1.8 r-400 act:fall e:out
@logo 2b
> 1b yard [zoom:1.12] | c:odo flat @250,890 s1.75 pose:hips@0,salute@.35; c:lutz smug @540,890 s1.75 pose:hips@0,salute@.4; c:hedda evil @820,890 s1.7 pose:salute; c:vorn shout @1290,890 s1.6 flip pose:sidef@0,fistup@.45
> 1b lines | odo smile @-400,430 s1.6 > @560,430 s1.6 > @620,430 s1.65 e:out pose:scratch; p:"ODO" @1240,700 s0.2 r-8 > s1.9 r-6 > s2 r-5 e:back front
> 1b sparkle | lutz smug @2000,430 s1.6 > @1060,430 s1.6 > @1000,430 s1.65 e:out pose:flick; p:"LUTZ" @390,700 s0.2 r8 > s1.8 r5 > s1.9 r4 e:back
> 1b fire | hedda evil @-400,430 s1.6 > @560,430 s1.6 > @620,430 s1.65 e:out pose:fists2; p:"HEDDA" @1190,700 s0.2 r-8 > s1.5 r-6 > s1.6 r-5 e:back
> 1b cellar [zoom:1.14] | c:griz laugh @480,890 s1.65 act:cheer; c:anselm smile @1130,890 s1.65 act:cheer; p:mug @800,1000 s1 > @800,620 s1.7 r-14 e:back
> 1b void [gray] | crake flat @800,430 s1.6 > @800,436 s1.63 e:lin
> 1b garden | c:phil smug @380,890 s1.8 > @500,890 s1.8 act:walk@0,bow@.55 d:0-.55 e:lin; c:ione smile @1230,890 s1.75 > @1120,890 s1.75 act:walk@0,-@.55 pose:chest d:0-.55 e:lin flip; p:swan @-200,800 s1 > @190,800 s1; p:swan @1800,810 s1.1 flip > @1440,810 s1.1
> 1b pinkburst | sere smile @800,1500 s1.6 > @800,470 s1.6 > @800,462 s1.64 e:out pose:cheeks; p:spark @300,240 s.4 > s1.6 act:pulse; p:spark @1290,300 s.3 > s1.3 act:pulse; p:spark @1220,650 s.2 > s1 act:pulse
> 1b roof [pan:d] | p:moon @800,-260 s.7 > @800,330 s.8 e:out
> 1b spot | p:moon @800,200 s.8 > @800,560 s.1 e:in; p:bowl @800,650 s1.3; c:lutz grin @300,890 s1.85 act:reach; c:odo smile @1300,890 s1.85 flip pose:hips
> 1b sea0 | c:odo blank @400,890 s1.7 pose:chin; c:lutz blank @680,890 s1.7 pose:scratch; c:hedda horror @950,890 s1.65 pose:cheeks; c:ione smile @1230,890 s1.65 pose:clasp; p:"?" @800,150 s.2 > s1.2 > s1.3 e:back
> .25b gloom | odo horror @800,450 s2.2
> .25b gloom | hedda horror @800,450 s2.2
> .25b gloom | phil horror @800,450 s2.2
> .25b gloom | lutz horror @800,450 s2.2
> 1b chase | c:lutz horror @1340,890 s1.75 act:run; c:odo horror @1040,890 s1.75 act:run; c:griz laugh @700,890 s1.55 act:run; c:anselm smile @370,890 s1.55 act:run; p:"LEAVE!" @800,140 s.3 r-5 > s1.4 > s1.45 e:back
> 1b gate | c:odo horror @60,890 s1.75 > @1760,890 s1.75 act:run e:lin; c:lutz horror @-230,890 s1.75 > @1500,890 s1.75 act:run e:lin; p:swan @-700,730 s1.1 > @1060,690 s1.1 act:flap e:lin; p:swan @-960,810 s1.1 > @800,770 s1.1 act:flap e:lin; p:swan @-1240,710 s1.1 > @480,670 s1.1 act:flap e:lin
> 1b bazaar [shake] | p:cloud @1900,800 s1.4 > @-400,800 e:lin; p:carpet2 @800,700 s1.25 r-4 > @840,660 s1.25 r5 act:float; c:odo/barrel horror @560,750 s1.8 > @600,710 s1.8 act:sit pose:cheeks; c:lutz/barrel sparkle @1000,750 s1.8 > @1040,710 s1.8 act:sit pose:up2
> 1b snow | c:wyrm grin @1290,890 s1.75 act:run flip; c:odo horror @220,890 s1.7 act:run flip; c:lutz laugh @510,890 s1.7 act:run flip; c:hedda horror @800,890 s1.65 act:run flip
> 1b field0 | p:treb @420,560 s.95 act:fire d:.1-1; c:odo/barrel sparkle @250,600 s1 > @1100,300 s.9 r500 > @1900,-200 s.6 r900 d:.16-1 act:fall e:lin; p:celestaran @1250,330 s.7 act:float
> 1b up | c:odo/barrel sparkle @200,760 s1.9 > @1000,470 s2 r12 act:fly e:out; p:duck @1700,300 s1 > @1250,220 s1 act:float e:out; p:cloud @1900,650 s1.6 > @-500,750 e:lin
> 1b lines | c:odo/barrel horror @310,890 s1.7 act:jump; c:lutz/flag laugh @640,890 s1.7 act:jump; c:griz/barrel laugh @980,890 s1.5 act:jump; c:anselm/barrel smile @1320,890 s1.5 act:jump
> 1b pinkburst | c:griz laugh @190,900 s1.5 pose:tada; c:lutz/flag grin @490,900 s1.7 pose:flick; c:odo/barrel laugh @800,900 s1.8 pose:up2; c:hedda flat @1110,900 s1.65 pose:cross; c:anselm smile @1410,900 s1.5 pose:tada
@logo 1b
`);
