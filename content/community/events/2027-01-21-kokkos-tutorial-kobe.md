---
layout: minimal
title: "Kokkos Tutorial in Kobe: Miyabi de Kokkos (Part I)"
date: "2026-12-28"
eventDate: "2027-01-21"
eventEndDate: "2027-01-22"
description: A two-day introductory Kokkos tutorial with free trial accounts on the Miyabi-G supercomputer, held at RIKEN R-CCS in Kobe, Japan.
sharing: false
metadata: none
---

The Kokkos team is going back to Japan! Join us in Kobe for **"Miyabi de Kokkos
(Part I)"**, a two-day introduction to Kokkos with hands-on exercises, mainly
on the Miyabi-G supercomputer. Miyabi-G is the GPU-accelerated subsystem of the
Miyabi supercomputer in Japan, which is based on NVIDIA GH200 Grace Hopper
Superchips. The tutorial is co-hosted by the Joint Center for Advanced High
Performance Computing (JCAHPC) and the RIKEN Center for Computational Science
(R-CCS).

The material ranges from introductory to fundamental, with both theory and
practical examples running on CPUs and GPUs. By the end, you should be able to
write new kernels with Kokkos or port existing kernels to it. Because Fortran
remains widely used in scientific computing in Japan, the tutorial also covers
interoperability with Fortran, such as calling Kokkos kernels from existing
Fortran code. You do not need deep C++ expertise to take part.

This is Part I of a two-part series. It is repeated in Kashiwa, near Tokyo, on
January 25–26, followed on January 27 by Part II, a day of working on your own
applications with the Kokkos developers. See
[Kokkos Tutorials in Kashiwa]({{% ref "community/events/2027-01-25-kokkos-tutorials-kashiwa" %}}).

## Event Details

**When:** Thursday, January 21 and Friday, January 22, 2027, 9:00 AM – 5:00 PM JST

**Where:** Hybrid. On-site at the [RIKEN Center for Computational Science (R-CCS)](https://www.r-ccs.riken.jp/access/) in Kobe, Hyogo, with online participation via Zoom. On-site participation is recommended.

**Registration:** [Register here](https://regist.cc.u-tokyo.ac.jp/entry6/form.html). Open to residents of Japan (see [Who Can Participate?](#who-can-participate)). Advance registration is required and closes at 17:00 JST on January 12, 2027. The number of participants is limited to 30, on a first-come, first-served basis.

**Official announcement:** [The University of Tokyo, Information Technology Center](https://www.cc.u-tokyo.ac.jp/en/events/lectures/290/)

---

## What You Will Learn

* **Day 1:** What Kokkos is and how to parallelize simple code (parallel
  patterns, policies, and bodies). Views and memory spaces, controlling where
  data lives and code executes, and reductions. Tightly nested loops with
  `MDRangePolicy`. The Kokkos Kernels math libraries.
* **Day 2:** Hierarchical parallelism with thread teams, execution space
  instances, and afternoon topics chosen by the audience: profiling with
  Kokkos Tools, or distributed and multi-GPU programming.

## Who Can Participate?

Each participant receives a free trial account, valid for about one month, on
the supercomputers of the Information Technology Center (ITC) at The University
of Tokyo, which are used for the exercises. Participation is open to faculty,
students, and researchers at universities, colleges of technology (KOSEN), and
research institutions, and to researchers and engineers at companies.
Participants must be residents of Japan, or be enrolled full-time at a Japanese
school or university and have arrived in Japan less than six months ago. See
the official announcement above for the full eligibility rules and the ITC
usage regulations.

You should be familiar with a compiled language, since Kokkos is a C++ library.
Basic knowledge of computer architecture and some experience with UNIX are
recommended. You need your own PC for the hands-on sessions, able to connect
to Zoom and to the supercomputers over SSH.
