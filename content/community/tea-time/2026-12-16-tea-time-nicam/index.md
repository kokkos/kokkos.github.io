---
title: "December tea-time: Porting NICAM from Fortran to C++/Kokkos with AI Coding Agents: Practice and Experience"
date: "2026-12-07"
eventDate: "2026-12-16"
description: "Kokkos tea-time talk by Xuanzhengbo Ren from the university of Tokyo."
thumbnail: featured.png
video: "p-AanHifS9k"
---

{{/* Talks start at 3 PM in Paris and last 45 minutes; the offset to the other time zones depends on the date. */}}
{{ $date := time.AsTime (printf "%sT15:00:00" .Page.Params.eventDate) "Europe/Paris" }}
{{ $times := slice }}
{{ range slice (slice "Pacific" "America/Los_Angeles") (slice "Eastern" "America/New_York") (slice "Paris" "Europe/Paris") (slice "Tokyo" "Asia/Tokyo") }}
    {{ $times = $times | append (printf "%s %s" (($date | time.In (index . 1)).Format "3 PM") (index . 0)) }}
{{ end }}
{{ $converter := printf "https://www.worldtimebuddy.com/?qm=1&lid=2988507,8,5,1850147&h=2988507&date=%s&sln=16-16.75" ($date.Format "2006-01-02") }}
<p>
    {{ $date.Format "Monday, January 2, 2006" }}, <a href="{{ $converter }}" target="_blank" rel="noopener noreferrer">{{ delimit $times ", " }}</a>.
    {{ if ge ($date.Format "2006-01-02") (now.Format "2006-01-02") }}
        <a href="#how-to-join">How to join</a>
    {{ end }}
</p>
{{ partial "community/tea-time-links.html" (dict "page" .Page "talk" .Page) }}
{{ with .Page.Params.video }}
    <div class="mt-4">
        {{ partial "assets/video.html" (dict "page" $.Page "provider" "youtube" "media-id" . "title" $.Page.Title) }}
    </div>
{{ end }}

## Abstract

Migrating from Fortran to C++/Kokkos offers richer software design capabilities and broader access to hardware accelerators through backends such as CUDA and HIP. However, legacy Fortran applications often have very large codebases, making manual porting time-consuming and costly. Recent advances in LLMs and AI coding agents have made large-scale code migration increasingly feasible. In this presentation, we use NICAM as a case study to introduce our porting workflow, discuss code verification methods, and evaluate the performance of the migrated code.

## Speaker

Xuanzhengbo Ren is a Project Assistant Professor at the Information Technology Center, the University of Tokyo. His research interests include HPC, software auto-tuning, and agentic AI workflows for HPC programming. He is currently working on modernizing legacy Fortran climate simulation codes by porting them to C++/Kokkos.

{{% tea-time-join %}}
