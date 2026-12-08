---
title: "C++ Reflection for Data Layout Abstraction"
date: "2026-02-12"
eventDate: "2026-02-18"
description: "Kokkos tea-time talk by Jolly Chen from CERN and the University of Twente."
video: "44JDTK5V1Sk"
---

{{< tea-time-details >}}

## Abstract

Good performance requires good memory access patterns. A common optimization dilemma is choosing between array-of-structures (AoS) and struct-of-arrays (SoA). However, in C++, changing the data layout between AoS to SoA requires modifying both the data structure declarations and the access syntax. This work is repetitive, time consuming, and can lead to less intuitive code. For example, with AoS, we can have an array of particles and access the third particle’s momentum with the syntax `particles[2].x`. In contrast, SoA requires the syntax `particles.x[2]`. To address this dilemma, we want to decouple memory organization from logical data access while preserving the standard C++ access syntax.

In this talk, Jolly will present different approaches to abstracting SoA as AoS at compile-time, using C++26 reflection and some Code Injection with Token Sequences as proposed by P3294, which she compare with manually defining SoAs. In addition, she will share her experience with using C++ reflection.

## Speaker

{{< image src="portrait.png" title="Jolly Chen" wrapper="col-6 col-md-3 mb-3" >}}

Jolly Chen is a second year PhD student in Computer Science at CERN, affiliated with the University of Twente in The Netherlands. The topic of her PhD is "Optimizing Memory Access patterns through Data Layout Transformation". Broadly speaking, her research interests are Performance Engineering, GPU Programming, and Performance Modelling.

{{% tea-time-join %}}
