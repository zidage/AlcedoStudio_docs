---
sidebar_position: 4
---

# GPU Backend: Vulkan

Since 0.3.8, Alcedo Studio has one GPU backend: Vulkan 1.3. Windows and Linux use the system Vulkan driver directly. macOS uses the MoltenVK that ships with the app to run Vulkan on Metal. All compute kernels are written in Slang and compiled to SPIR-V, shared by the three platforms.

The code of the CUDA, OpenCL and Metal backends has left the build and is archived under `alcedo_studio/deprecated/` in the main repository. The 0.3.8 preview is the last version with these three backends.

---

## Source locations

| Location | Contents |
| --- | --- |
| `alcedo_studio/src/vulkan/` | Vulkan context, device selection, capability checks, memory allocation (VulkanMemoryAllocator), pipeline cache, shader module registry |
| `alcedo_studio/src/vulkan/shader/` | Shared Slang headers |
| `alcedo_studio/src/edit/runtime/vulkan/` | The passes of each processing stage: develop, local tone, color grading, masks, AI mask overlay, geometry, display transform, Film Print, grain, diffusion, frame presentation |
| `alcedo_studio/src/edit/runtime/vulkan/shader/` | The Slang compute shaders of these passes |

---

## Start

Before it opens the window, Alcedo Studio runs a separate check program in a child process, which starts Vulkan on your graphics card and runs the checks. If the child process crashes, times out or gives no passing result, the check fails; this way a driver problem doesn't take the main program down directly. A passing result is recorded per driver and app version, and the check runs again after a driver or Alcedo Studio update. When the check fails, the main program shows an error dialog (with details and the log path) and then quits; it doesn't switch to another backend. The "Previous Release" link in the dialog points to the 0.3.8 preview.

After the check passes, `Settings > Acceleration` shows the backend, device, driver version and check result.

---

## Where a frame goes

1. The results of RAW decode, demosaic and AI Denoise (the model itself runs on DirectML or Core ML) go into GPU memory.
2. Develop, color grading nodes, the display transform and post processing all happen in GPU memory; intermediate results don't go back to host memory.
3. The editor hands the final frame directly to Qt Quick for display; on macOS the Vulkan frame is displayed through Metal.
4. The scopes and the color probe read the data of the same frame on the GPU.

During export, GPU memory and the AI Denoise session are kept between the photos in the queue, so a long queue is faster on average than exporting photos one by one.

---

## Debugging and profiling

- Windows / Linux: RenderDoc captures the compute passes; NVIDIA Nsight Graphics or AMD Radeon GPU Profiler show the timings.
- macOS: Xcode's Metal frame capture shows the Metal commands that MoltenVK produces; errors from the Metal runtime are in the system log.
- The Vulkan validation layers are useful in debug builds. Run with them on once before you file an issue.
