/* The opening. Twenty-four bars at 168, one cut to a bar, and everybody ends up in a barrel. */
window.EPISODES = [];
Film.opening(`
> 1b inkburst [shake] | c:odo/barrel horror @-160,560 s1.5 > @1760,420 s1.5 r760 ~170 act:fall e:lin
> 1b up | p:celestara @1130,390 s.95 > s1.05 act:float; p:cloud @300,900 > @300,-200 e:lin; p:cloud @1400,1100 > @1400,100 e:lin; c:lutz/flag sparkle @470,1150 s1.3 > @560,380 s1.3 r-400 act:fall e:out
@logo 2b
> 1b yard [zoom:1.12] | vorn shout @1120,420 s1.05; c:odo flat @300,850 s1.1; c:lutz smug @520,850 s1.1; c:hedda evil @740,850 s1.05
> 1b lines | odo smile @-400,430 s1.75 > @560,430 s1.75 > @620,430 s1.8 e:out; p:"ODO" @1240,700 s0.2 r-8 > s1.9 r-6 > s2 r-5 e:back front
> 1b sparkle | lutz smug @2000,430 s1.75 > @1060,430 s1.75 > @1000,430 s1.8 e:out; p:"LUTZ" @390,700 s0.2 r8 > s1.8 r5 > s1.9 r4 e:back
> 1b fire | hedda evil @-400,430 s1.75 > @560,430 s1.75 > @620,430 s1.8 e:out; p:"HEDDA" @1190,700 s0.2 r-8 > s1.5 r-6 > s1.6 r-5 e:back
> 1b cellar [zoom:1.14] | griz laugh @500,450 s1.25 act:hop; anselm smile @1100,450 s1.25 act:hop; p:mug @800,900 s1 > @800,560 s1.7 r-14 e:back
> 1b void [gray] | crake flat @800,430 s1.6 > @800,436 s1.63 e:lin
> 1b garden | phil smug @520,420 s1.2 > @560,420 s1.2 e:out; ione smile @1080,430 s1.2 > @1040,430 s1.2 e:out; p:swan @-200,760 s1 > @240,760 s1; p:swan @1800,790 s1.1 flip > @1420,790 s1.1
> 1b pinkburst | sere smile @800,1500 s1.7 > @800,470 s1.7 > @800,462 s1.74 e:out; p:spark @360,240 s.4 > s1.6 act:pulse; p:spark @1250,300 s.3 > s1.3 act:pulse; p:spark @1180,650 s.2 > s1 act:pulse
> 1b roof [pan:d] | p:moon @800,-260 s.7 > @800,330 s.8 e:out
> 1b spot | p:moon @800,250 s.9 > @800,560 s.1 e:in; p:bowl @800,650 s1.3; lutz grin @330,470 s1.05; odo smile @1270,470 s1.05 flip
> 1b sea0 | c:odo blank @560,850 s1.2; c:lutz blank @760,850 s1.2; c:hedda horror @960,850 s1.15; c:ione smile @1140,850 s1.15; p:"?" @800,300 s.2 > s1.6 > s1.7 e:back
> .25b gloom | odo horror @800,450 s2.4
> .25b gloom | hedda horror @800,450 s2.4
> .25b gloom | phil horror @800,450 s2.4
> .25b gloom | lutz horror @800,450 s2.4
> 1b chase | c:lutz horror @1310,830 s1.35 act:run; c:odo horror @1040,850 s1.35 act:run; c:griz laugh @740,840 s1.45 act:run; c:anselm smile @440,850 s1.45 act:run; p:"LEAVE!" @800,240 s.3 r-5 > s1.9 > s1.95 e:back
> 1b gate | c:odo horror @-100,800 s1.2 > @1700,800 s1.2 act:run e:lin; c:lutz horror @-330,820 s1.2 > @1470,820 s1.2 act:run e:lin; p:swan @-700,700 s1.1 > @1000,660 s1.1 act:flap e:lin; p:swan @-960,790 s1.1 > @760,740 s1.1 act:flap e:lin; p:swan @-1240,690 s1.1 > @460,650 s1.1 act:flap e:lin
> 1b bazaar [shake] | void shock @800,470 s1.15 r-78 > @820,430 s1.15 r-84 act:float; c:odo/barrel horror @640,430 s1; c:lutz/barrel sparkle @900,400 s1; p:cloud @1900,800 s1.4 > @-400,800 e:lin
> 1b snow | wyrm grin @1180,460 s1.15 act:hop; c:odo horror @240,830 s1.2 act:run flip; c:lutz laugh @470,830 s1.2 act:run flip; c:hedda horror @700,830 s1.15 act:run flip
> 1b field0 | p:treb @420,560 s.95 act:fire d:.1-1; c:odo/barrel sparkle @250,620 s.8 > @1100,300 s.6 r500 > @1900,-200 s.4 r900 d:.16-1 act:fall e:lin; p:celestaran @1250,330 s.7 act:float
> 1b up | c:odo/barrel sparkle @200,700 s1.7 > @1000,450 s1.9 r12 act:fly e:out; p:duck @1700,300 s1 > @1150,260 s1 act:float e:out; p:cloud @1900,650 s1.6 > @-500,750 e:lin
> 1b lines | c:odo/barrel horror @330,840 s1.5 act:jump; c:lutz/flag laugh @640,840 s1.5 act:jump; c:griz/barrel laugh @960,840 s1.6 act:jump; c:anselm/barrel smile @1280,840 s1.6 act:jump
> 1b pinkburst | odo/barrel laugh @800,520 s1.05; lutz/flag grin @470,470 s1.05; hedda flat @1130,470 s1.05; griz laugh @190,430 s1.1; anselm smile @1420,430 s1.1
@logo 1b
`);
