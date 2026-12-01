---
title: "An elastic escapade"
date: 2026-12-01
description: "Series elastic actuation, pretension, and working with hard constraints"
tags: ["Robotics", "Hardware"]
draft: true
project: helios
---

In the last post I picked the actuators. The knee is driven by an AKE90-8 sitting up in the thigh, and the torque gets down to the knee through a pair of Dyneema tendons. This post is about what sits between the motor and the knee, a spring. Why I want one, how stiff it should be, the first system I built around it, and why I had to throw that system away.

## Why put a spring in a robot?

Intuitively you want your transmission to be as stiff as possible. The motor turns, the joint turns, done. So why would I deliberately make it soft?

A series elastic actuator puts a spring in the force path between the motor and the joint. That buys you a few things.

- **Impacts.** When the foot hits the ground, the spring takes the shock first. The motor and its gearbox don't feel the full hit, and they get a few milliseconds to react.
- **Energy storage.** A spring can store energy during landing and give it back during the push off, just like our tendons do when we jump.
- **Force sensing.** If you know the spring rate and measure its deflection, you know the force. The spring becomes a load cell for free.

## The challenges

Of course there's a catch. A spring between the motor and the joint means the motor no longer directly controls the joint position. Under load the knee sags by

$$
\delta\,[\mathrm{rad}] = \frac{\tau\,[\mathrm{N\,m}]}{k\,[\mathrm{N\,m/rad}]}
$$

and the motor has to wind up the spring before any torque arrives at the knee. The motor can only turn so fast, so the softer the spring, the slower the torque can build. A landing is over in 20 to 50 ms, so if the spring is too soft the knee simply buckles before the motor catches up.

Too stiff, on the other hand, and the spring does nothing. No impact filtering, no storage, you might as well bolt the motor straight to the joint.

Another thing I had to wrap my head around is that the motor's controller sits in series with the spring. It can make the knee feel *softer* than the spring, but never stiffer. So the spring should be chosen for the things only a spring can do, and the controller handles the rest.

## The target stiffness

Weighing those two ends against each other, sag under load, how fast torque can build up, bounce frequencies of the leg and work on how series springs boost the power of jumping robots ([Paluska and Herr, 2006](https://doi.org/10.1016/j.robot.2006.02.013)), the sweet spot came out at

$$
k_{\mathrm{ideal}} \approx 500\,\mathrm{N\,m/rad}
$$

That's about 28° of sag at the knee's peak torque of 245 N m. Real impact filtering, real energy storage.

But a spring also has to fit in the leg. Its travel scales with $1/k$, so a soft joint means a long spring, and the thigh only has so much room. Almost doubling the stiffness almost halves the stroke, so I compromised on

$$
k_{\mathrm{target}} \approx 900\,\mathrm{N\,m/rad}
$$

That's still inside the useful window, with about 15° of sag at peak, and the knee torque can still change by 150 N m in about 13 ms, fast enough for a landing. In exchange, the spring gets a lot shorter.

## Why tendons need pretension

Before going further, there's one thing about tendons that shapes everything else. A tendon can only pull. To drive a knee both ways you need two of them, one in front to extend and one behind to flex, both wrapped around a drum on the knee axis. The torque transmitted to the knee is the difference in tension between the two tendons, multiplied by the drum radius.

$$
\tau\,[\mathrm{N\,m}] = r\,[\mathrm{m}] \cdot \left(T_{\mathrm{front}} - T_{\mathrm{back}}\right)\,[\mathrm{N}]
$$

If both tendons were just hanging there loosely, the slack one would flop around. You'd get backlash every time the torque changes direction, and a slack tendon can jump off its drum. So we pretension both tendons with the same force $T_0$. When the motor pulls, one side gains $\Delta T$ and the other loses $\Delta T$. As long as the loose side never reaches zero, both tendons stay taut, both springs stay active, and the knee has no backlash.

The motor can never pull harder than its peak torque, so the pretension follows directly from the motor's 170 N m and the 38 mm capstan radius, plus a 20 % margin for the rotor's inertia and friction.

$$
T_0\,[\mathrm{N}] = 1.2 \cdot \frac{\tau_{m,\mathrm{peak}}\,[\mathrm{N\,m}]}{2\,r_m\,[\mathrm{m}]} = 1.2 \cdot \frac{170}{2 \cdot 0.038} \approx 2.68\,\mathrm{kN}
$$

At the motor's peak the tight tendon sees 4.92 kN and the loose one is still holding 0.44 kN. That's a lot of force sitting in a leg permanently, which is also why the tendon is DM20 Dyneema, a grade that barely creeps.

## The first system with springs, pulleys and idlers

The first idea, the one I worked on for most of November, put the spring on a loop beside the tendon, an architecture borrowed from tendon-driven robot hands ([Hellman and Santos, 2012](https://doi.org/10.1109/BioRob.2012.6290939)). The tendon runs over two fixed guide pulleys and around an idler pulley. A die spring pushes the idler outwards, against the pull of the tendon. A screw coaxial with the spring allows you to set the pretension.

![The first tensioner, two mirrored idler modules with die springs in the thigh](/images/idler-tensioner.jpg)

The nice thing about this layout is that the spring housing is fixed to the thigh while the tendon slides through the loop. The catch is that the spring sees **twice** the tendon tension and moves half the tendon stretch, so for the same joint stiffness it needs to be four times stiffer and carry twice the force.

$$
k\,[\mathrm{N\,m/rad}] = \frac{k_s\,[\mathrm{N/m}] \cdot r^2\,[\mathrm{m^2}]}{2}
$$

To pick the spring, I mapped every catalogue die spring and disc spring stack that can carry the peak force on the loop, about 11 kN, against the knee stiffness it would give. Taller stacks are softer, so stiffness trades directly against length. A stack of disc springs could hit 900 N m/rad, but it needs 15 to 17 individual discs aligned on a shaft, with friction between them. A single off-the-shelf die spring, the HPC R206810 (Ø50 mm, 64 mm long, 709 N/mm), hit the target with the shortest length on the whole map.

With one on each tendon and the 54.75 mm knee drum, the knee came out at about **17 N m/°, or roughly 975 N m/rad** including the stretch of the tendon. Right on target.

## Why it didn't work

So the stiffness was perfect. Problem solved, right? WRONG!

Each module needed a big spring rated for twice the tendon load, an idler, two guide pulleys, bearings, a carriage that slides, a preload screw and a housing to hold it all. Two of those per knee came to **3.38 kg per leg**, all of it in the thigh. On top of that the thigh was so full of hardware that there was no room left to route the ankle tendons through it.

The whole thigh had ballooned to about 12.8 kg against a budget of 6.4 kg in the simulation model. A walking robot doesn't forgive that, every gram in the leg has to be swung back and forth with every step. It had to go.

## The new system with a spring link at the end of the tendon

So I went back to the most basic version of a series elastic actuator and put the spring directly in series with the tendon. Motor pulls the tendon, tendon pulls the spring, spring pulls the knee. No loop, no idlers, no extra pulleys.

The reason I hadn't done that from the start is that a spring in the middle of the tendon would have to slide up and down the thigh every time the knee bends, and there's just no room for that. But the tendon doesn't have to end at the thigh. If it runs over the drum that turns the knee and ends on the shank instead, the spring can sit right there at the very end, bolted to the shank. The drum and the shank turn together, so the spring just rides along and never has to slide anywhere. All it does is stretch.

![The new in-line spring link, bolted to the shank](/images/spring-link.jpg)

That's what this little thing is. The tendon hooks onto the purple fork at the top. The fork pulls on a pin, and the pin squeezes a die spring hidden inside the blue housing, which is bolted to the shank. Pull harder on the tendon and the spring squeezes a bit more. That's the whole trick.

And because the spring sits right in line with the tendon, it only has to carry the tendon tension $T$, not the $2T$ the idler loop put on it. Half the force means a much smaller spring, an HPC R206708, just 40 mm across and 51 mm long.

Each link weighs about 0.53 kg, so about **1.06 kg per leg** instead of 3.38 kg, and it's on the shank instead of crammed into the thigh. The thigh is now free for the ankle tendons.

## The compromise on stiffness

Nothing is free though. An in-line spring isn't softened by the loop anymore, and with both pretensioned springs active the knee stiffness becomes

$$
k\,[\mathrm{N\,m/rad}] = 2\,k_s\,[\mathrm{N/m}] \cdot r^2\,[\mathrm{m^2}]
$$

With the R206708 (628 N/mm) and the tendon stretch in series, that's about **45 N m/°, or roughly 2580 N m/rad**. That's almost three times my compromise of 900 N m/rad, and about five times the 500 N m/rad I started out wanting. The sag at peak drops from about 15° to about 5°.

Why not just use a softer spring? To hit 900 N m/rad in line, the spring would need around 150 N/mm and about 33 mm of travel at peak. Die springs only take about a quarter of their length in travel, so that's a spring well over 100 mm long, plus its housing, hanging off the lower leg. That is exactly the weight I was trying to get rid of.

So the trade is a stiffer knee that still has real compliance, still filters the sharpest part of an impact and still works as a force sensor, for about 2.3 kg less per leg. I'll take it.

## Setting the pretension

The pretension is set with the orange collar on top of the link. It screws into the housing on a big fine thread and compresses the spring from above. Turning it with a spanner that hooks into the slots in the collar raises the tension, the pin underneath can't rotate, so the tendon never twists. The thread is self locking under load, and a small locking screw holds it as a backup.

My first instinct was to count collar turns. It turns out that doesn't work, because both tendons form one closed loop with the motor and their stretch shares the travel, so one turn only adds 0.26 to 0.36 kN. Instead I read the gap between the fork and the collar. Every 1 mm of spring compression is 0.63 kN. The target pretension of 2.68 kN is 4.27 mm of spring travel.

Since the spring is running closer to its rating than I'd like, there's also a hard stop inside the link. At 9.5 mm of travel (5.95 kN) the pin shoulder lands on the collar and the link goes rigid. At the motor's peak the spring only reaches 7.83 mm, so the stop is never touched in normal use. It's there for the day something goes wrong.

## Next steps

The links have gone from 16 parts to 11 over a few rounds of simplification, and the design is now in the main CAD model. Next up are the drawings so the parts can be machined, and a bench test with one link, a load cell and 100 000 cycles to see whether the spring survives.

## References

R. Hellman and V. Santos, "Design of a back-driveable actuation system for modular control of tendon-driven robot hands," *4th IEEE RAS & EMBS International Conference on Biomedical Robotics and Biomechatronics (BioRob)*, pp. 1293–1298, 2012. [doi:10.1109/BioRob.2012.6290939](https://doi.org/10.1109/BioRob.2012.6290939)

D. Paluska and H. Herr, "The effect of series elasticity on actuator power and work output: Implications for robotic and prosthetic joint design," *Robotics and Autonomous Systems*, vol. 54, no. 8, pp. 667–673, 2006. [doi:10.1016/j.robot.2006.02.013](https://doi.org/10.1016/j.robot.2006.02.013)

Thanks for reading!

-Sencan
