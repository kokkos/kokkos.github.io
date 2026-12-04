---
title: "KokkosFFT: Performance-Portable Fast Fourier Transform interface for Kokkos Applications"
date: "2026-04-16"
eventDate: "2026-05-20"
description: "Kokkos tea-time talk by Yuuichi Asahi from CEA."
video: "lef6aCWYIYY"
---

{{< tea-time-details >}}

## Abstract

Kokkos-FFT provides a unified, performance-portable interface for Fast Fourier Transforms (FFTs) within the Kokkos ecosystem. It seamlessly integrates with de facto standard FFT libraries, including FFTW, cuFFT, rocFFT, and oneMKL. Designed for simplicity and efficiency, Kokkos-FFT offers a user experience akin to numpy.fft for in-place and out-of-place transforms, while leveraging the raw speed of vendor-optimized libraries. Recently, we have implemented the prototype of the distributed version on top of MPI. In the talk, we will introduce the basic APIs and implementation details. We will present the benchmark results solving 3D Navier-Stokes equations with distributed FFTs. We will also present future development plans.

## Speaker

Yuuichi Asahi is a research scientist at Maison de la Simulation, CEA, France. He has focused on the nonlinear plasma turbulence by means of gyrokinetic simulations. High performance computing and large scale data management are key ingredients for these simulations. His current interests include accelerating the gyrokinetic simulation codes for more complicated physics, and analysing the large scale simulation results with machine/deep learning methods.

{{% tea-time-join %}}
