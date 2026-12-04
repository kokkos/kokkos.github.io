---
title: "Bringing Kokkos Performance Portability to BigDFT's Poisson Solver: a Fortran/C++ Interoperability Journey"
date: "2026-09-18"
eventDate: "2026-10-21"
description: "Kokkos tea-time talk by Thibault Cimic from CEA Grenoble."
video: "p-AanHifS9k"
---

{{< tea-time-details >}}

## Abstract

BigDFT is a suite of libraries for electronic structure calculations based on Daubechies wavelets, developed at L_Sim (CEA/DRF/IRIG/DEPHY/MEM, Grenoble) and primarily orchestrated in Fortran. Among its components, the psolver library computes the electrostatic potential via an explicit formulation of the solution of the Poisson equation, which translates into a Fast Fourier Transform algorithm applied to the 3D charge density discretized on the wavelet basis. To run on the wide variety of HPC architectures, psolver offers a range of backends implementing a similar algorithm for different hardware and programming models: SGFFT for pure Fortran/OpenMP on CPU, ONEMATHCPU for SYCL/OpenMP on CPU, ONEMATHGPU for SYCL on GPU (CUDA/HIP), a native CUDA backend for NVIDIA GPUs, and others.
Over the past year, as part of a joint project between L_Sim and the Maison de la Simulation (CEA/DRF, Saclay) within the CExA exascale initiative, we have developed a new Kokkos-based backend for psolver, packaged as the external library libpsolverkokkos and recently integrated upstream into BigDFT. It provides two selectable execution paths, KOKKOSCPU and KOKKOSGPU, that map onto Kokkos' own device backends (Serial, OpenMP, C++ Threads on CPUs; CUDA, HIP, SYCL on GPUs) — a single implementation covering the entire range of psolver's target hardware.
This talk describes the design of the Kokkos backend, with a focus on the Fortran/C++ interoperability challenges that arise when embedding a modern C++ performance-portability library inside a large Fortran simulation code: memory ownership, view lifetime across language boundaries, runtime backend selection, and build-system integration. We also discuss the performance obtained compared to psolver's native backends, in particular `KOKKOSGPU<CUDA>` versus the hand-written CUDA backend and `KOKKOSGPU<HIP>` versus the SYCL-based `ONEMATHGPU` backend.

## Speaker

Thibault Cimic is an HPC research engineer in applied mathematics at L_Sim (CEA Grenoble), jointly with the Maison de la Simulation (CEA Saclay) within the CExA exascale program. His background spans numerical linear algebra, PDE solvers and parallelization (INRIA ALPINES, CEA/LGL). Over the past year, he developed the Kokkos backend of psolver, BigDFT's Poisson solver, and now contributes to the Kokkos ecosystem to improve Fortran/C++ interoperability for scientific codes.

{{% tea-time-join %}}
