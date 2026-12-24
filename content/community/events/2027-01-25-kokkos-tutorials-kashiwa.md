---
layout: minimal
title: "Kokkos Tutorials in Kashiwa: Miyabi de Kokkos (Parts I and II)"
date: "2026-12-28"
eventDate: "2027-01-25"
eventEndDate: "2027-01-27"
description: A two-day introductory Kokkos tutorial followed by a day of hands-on work on your own applications, with free trial accounts on the Miyabi-G supercomputer, at The University of Tokyo's Kashiwa Campus.
sharing: false
metadata: none
---

The Kokkos team is going back to Japan! Join us at The University of Tokyo's
Kashiwa Campus for **"Miyabi de Kokkos"**: two days of introductory lectures
and hands-on exercises (Part I), followed by a day of working with the Kokkos
developers on your own application (Part II). The tutorials are co-hosted by
the Joint Center for Advanced High Performance Computing (JCAHPC) and the RIKEN
Center for Computational Science (R-CCS). The exercises run mainly on Miyabi-G,
the GPU-accelerated subsystem of the Miyabi supercomputer in Japan, which is
based on NVIDIA GH200 Grace Hopper Superchips.

Because Fortran remains widely used in scientific computing in Japan, Part I
places emphasis on interoperability with Fortran, such as calling Kokkos
kernels from existing Fortran code, and is organized so that you do not need
deep C++ expertise to take part. Part II features a case study of porting a
Fortran application to Kokkos with an AI coding agent.

A Kobe edition of Part I takes place just before, on January 21–22. See
[Kokkos Tutorial in Kobe]({{% ref "community/events/2027-01-21-kokkos-tutorial-kobe" %}}).

## Event Details

| | Part I | Part II |
|---|---|---|
| **When** | Mon–Tue, January 25–26, 2027, 9:00 AM – 5:00 PM JST | Wed, January 27, 2027, 9:00 AM – 4:30 PM JST |
| **Focus** | Fundamentals, with lectures and hands-on exercises | Work on your own application, plus a case study of porting with agentic AI |
| **Format** | Hybrid (on-site recommended) | On-site, with the 11:30 lecture also streamed on Zoom |
| **Seats** | 30 | 20 |

**Where:** Room 315 (3F), General Research Building 2, Kashiwa Campus, The University of Tokyo, Kashiwa, Chiba.

**Registration:** Open to residents of Japan (see [Who Can Participate?](#who-can-participate)). Registration for both parts closes at 17:00 JST on January 18, 2027. The two parts need separate registrations, with first-come, first-served seats. Attending Part I is not required for Part II, but participants with little Kokkos experience are encouraged to attend it.

* [Register for Part I (January 25–26)](https://regist.cc.u-tokyo.ac.jp/entry8/form.html)
* [Register for Part II (January 27)](https://regist.cc.u-tokyo.ac.jp/entry9/form.html)

**Official announcements:** [Part I](https://www.cc.u-tokyo.ac.jp/en/events/lectures/291/) and [Part II](https://www.cc.u-tokyo.ac.jp/en/events/lectures/292/) (The University of Tokyo, Information Technology Center)

---

## Part I: Fundamentals (January 25–26)

* **Day 1:** What Kokkos is and how to parallelize simple code (parallel
  patterns, policies, and bodies). Views and memory spaces, controlling where
  data lives and code executes, and reductions. Tightly nested loops with
  `MDRangePolicy`. The Kokkos Kernels math libraries.
* **Day 2:** Hierarchical parallelism with thread teams, execution space
  instances, and afternoon topics chosen by the audience: profiling with
  Kokkos Tools, or distributed and multi-GPU programming.

## Part II: Bring Your Own Application (January 27)

Participants spend the day working with members of the Kokkos development team
to improve the portability and performance of their own applications. To make
the most of it, bring an application that builds on the tutorial system, and
ideally know where its bottlenecks are so the work can focus on high-impact
kernels.

The 11:30 – 12:30 slot features a talk, *Migrating a Legacy Scientific
Application with an AI Coding Agent: NICAM from Fortran to Kokkos*, by
Xuanzhengbo Ren (The University of Tokyo), which is also streamed on Zoom.

## Who Can Participate?

Each participant receives a free trial account, valid for about one month, on
the supercomputers of the Information Technology Center (ITC) at The University
of Tokyo, which are used for the exercises. Participation is open to faculty,
students, and researchers at universities, colleges of technology (KOSEN), and
research institutions, and to researchers and engineers at companies.
Participants must be residents of Japan, or be enrolled full-time at a Japanese
school or university and have arrived in Japan less than six months ago. Part
II has additional conditions for non-Japanese nationals and for corporate trial
use. See the official announcements above for the full eligibility rules and
the ITC usage regulations.

You should be familiar with a compiled language, since Kokkos is a C++ library.
Basic knowledge of computer architecture and some experience with UNIX are
recommended. You need your own PC for the hands-on sessions, able to connect
to the supercomputers over SSH, and to Zoom if you join online.
