---
sidebar_position: 4
---

# GPU Backend: Vulkan

## 1 Scope

This page gives the source locations, the start check, the frame path and the debug methods of the Vulkan backend. This page applies to Alcedo Studio 0.3.8. It is for developers.

## 2 Overview

### 2.1 Backend

From 0.3.8, Alcedo Studio has only one GPU backend: Vulkan 1.3.

- Windows and Linux use the Vulkan driver of the system.
- macOS uses the MoltenVK that is in the app bundle. MoltenVK converts Vulkan to run on Metal.

All compute kernels are written in Slang and compiled to SPIR-V. The three platforms use the same kernels.

The code of the CUDA, OpenCL and Metal backends is removed from the build. This code is archived under `alcedo_studio/deprecated/` in the main repository. The 0.3.8 preview is the last version with these three backends.

### 2.2 Source locations

Table 1 gives the source locations of the Vulkan backend.

**Table 1 Source locations**

| Location | Contents |
| --- | --- |
| `alcedo_studio/src/vulkan/` | Vulkan context, device selection, capability checks, memory allocation (VulkanMemoryAllocator), pipeline cache, shader module registry |
| `alcedo_studio/src/vulkan/shader/` | Shared Slang headers |
| `alcedo_studio/src/edit/runtime/vulkan/` | The pass of each process stage: develop, local tone, color grade, masks, AI mask overlay, geometry, display transform, Film Print, grain, diffusion, frame presentation |
| `alcedo_studio/src/edit/runtime/vulkan/shader/` | The Slang compute shaders of these passes |

### 2.3 Start check

Before it opens the window, Alcedo Studio runs a separate check program in a child process. This program starts Vulkan on the graphics card of the computer and does the checks. Thus a driver problem does not cause a crash of the main program.

- A crash of the child process, a timeout, or no pass result is a failure.
- A pass result is recorded for each driver version and application version. After an update of the driver or of Alcedo Studio, the check runs again one time.
- If the check fails, the main program shows an error dialog with the details and the log path. Then the main program closes. It does not change to a different backend. The **Previous Release** link in the dialog goes to the 0.3.8 preview.

After the check passes, **Settings > Acceleration** shows the backend, the device, the driver version and the check result. Refer to [Settings](../settings/preferences.md).

### 2.4 Frame path

A frame goes through these stages in this sequence:

1. The results of RAW decode, demosaic and AI Denoise go into GPU memory. The AI Denoise model itself runs on DirectML or Core ML.
2. Develop, grading nodes, the display transform and post processing all occur in GPU memory. The intermediate results do not go back to host memory.
3. The Editor gives the final frame to Qt Quick for display. On macOS, the Vulkan frame shows through Metal.
4. The scopes and the color probe read the data of the same frame on the GPU.

During an export, the GPU memory and the AI Denoise session stay available between the photos of the queue. Thus a long queue has a higher average speed than an export of one photo at a time.

## 3 Procedures

To debug a compute pass or to analyze the time of each pass, use these tools for each platform:

- Windows and Linux: use RenderDoc to capture compute passes. Use NVIDIA Nsight Graphics or AMD Radeon GPU Profiler to examine the time of each pass.
- macOS: use the Metal frame capture of Xcode to examine the Metal commands that MoltenVK makes. Find the errors of the Metal runtime in the system log.

Before you report an issue, we recommend that you run the application one time in a debug build with the Vulkan validation layers on.

See also: [Architecture Overview & Core Design](./architecture-overview.md), [Build from Source](./build-from-source.md), [Installation](../getting-started/installation.md).
