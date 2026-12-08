---
title: "UNIVERS CFD"
entryType: "application"
area: ["Chemistry", "Computational Fluid Dynamics", "Multiphysics", "Plasma Physics & MHD"]
summary: "3D multiphysics solver for non-equilibrium hypersonic aerothermodynamics and atmospheric reentry"
institution: ["UNIVERS EXASCALE"]
availability: "Restricted"
status: "In production"
website: "https://univers-exascale.fr"
documentation: "https://univers-exascale.fr/recherche/"
libraries: ["kokkos-kernels"]
contactName: "Jean-Marie Laurent"
contactEmail: "support@univers-exascale.fr"
---

{{< application-details >}}

{{< image src="img/applications/univers-cfd/univers-exascale-logo.png" >}}

**UNIVERS CFD** is a sovereign 3D multiphysics solver (`C++20` / `Kokkos 5.1.1` / `CUDA-Aware MPI`) developed in France by **UNIVERS EXASCALE** for non-equilibrium hypersonic aerothermodynamics, atmospheric reentry plasmas, radiative transfer, and thermal protection system (TPS) carbon ablation.

Compiled with `LLVM/Clang 18.1.8` and `CUDA 12.4.1` (`CUDA sm_80` and `OpenMP` backends) and qualified in production on the **GENCI Jean Zay** supercomputer (IDRIS) from **8 to 32 NVIDIA A100-SXM4-80GB GPUs**, the platform combines two 3D engines sharing a formally verified microscopic `0D` physics core (`20` modules, `414/414` unit tests, `100/100` CTest suites on `8× A100`):

- **`univers_sts` (Distributed 3D Structured Solver):** reaches **76.72 Mcell/s** in weak scaling on `32× A100` (`67.11M` cells, **7.38 billion FP64 state DOFs** across `110` State-to-State variables, **2.50 TB/s** aggregate HBM2e bandwidth, FP64 transport and implicit Tensor Core chemistry emitting `148` `SASS DMMA` instructions, conservative mixed FP64/FP32 species convective fluxes, `243/285` CUDA kernels with `0-byte` local stack frame, and bit-exact `0-ULP` multi-GPU/MPI and HDF5 restart determinism).
- **`univers_amr` (Block-Structured 2:1 Octree AMR Solver):** conservative `2:1` octree refinement with Berger-Colella refluxing (down to `Δx = 7.81 µm` wall spacing and `46.9M×` volume compression on NASA FIRE II) and direct `.stl` CAD immersion via exact Generalized Winding Number (`115,132` facets on Columbia Orbiter at `3.71 GiB` VRAM/GPU, zero manual volume meshing).

**Coupled Physics & V&V:** `WENO5-Z` / `HLLC` shock-capturing, `110`-variable rovibrational State-to-State (`StS-110`) and `2T` kinetics (`11`-species ionized air and `20`-species Air-Carbon), exact `106`-state ambipolar Stefan-Maxwell multicomponent diffusion, 3D `DOM S8` (`80` directions) VUV radiative transfer with self-absorption, and surface carbon ablation (`char PICA SEB`). Validated against **7 international flight and ground benchmarks** (NASA FIRE II, DLR HEG, NASA RAM-C II RF blackout, Lobb 1964 sphere, CUBRC Run 28 SWBLI onset, NASA char PICA Arc-Jet, Columbia Orbiter), with open V&V metrics and 300 DPI plates at https://univers-exascale.fr and hardware qualification details at https://univers-exascale.fr/logiciel/.

{{< application-links >}}
