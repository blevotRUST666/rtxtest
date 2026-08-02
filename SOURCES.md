# Official sources

Product, technology and partner-design references were checked on
**2026-07-29**. Specification values come from first-party NVIDIA pages.
Retail availability is intentionally not cached or claimed.

## Product specifications

| Product / scope | Official source | Fields used |
| --- | --- | --- |
| RTX 50 Series comparison | [NVIDIA compare](https://www.nvidia.com/en-us/geforce/graphics-cards/compare/) | Architecture, Tensor/RT generation, PCIe, display outputs, maximum resolution, technologies and cross-checks |
| GeForce RTX 5060 desktop | [RTX 5060 family](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5060-family/) | CUDA, AI TOPS, RT TFLOPS, clocks, memory, bandwidth, power, connectors, NVENC/NVDEC and launch price |
| GeForce RTX 5070 desktop | [RTX 5070 family](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/) | CUDA, AI TOPS, RT TFLOPS, clocks, memory, dimensions, power, connectors, NVENC/NVDEC and launch price |
| GeForce RTX 5080 desktop | [RTX 5080](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5080/) | CUDA, AI TOPS, RT TFLOPS, clocks, memory, dimensions, power, connectors, NVENC/NVDEC and launch price |
| GeForce RTX 5090 desktop | [RTX 5090](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/) | CUDA, AI TOPS, RT TFLOPS, clocks, memory, dimensions, power, connectors, NVENC/NVDEC and launch price |
| CUDA capability | [CUDA GPUs](https://developer.nvidia.com/cuda/gpus) | Compute capability 12.0 for RTX 50 Series desktop GPUs |
| Launch announcement | [RTX 50 Series starts at $299](https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-arrives-for-every-gamer-starting-at-299) | Launch positioning and announced starting prices |
| Official outbound buying destination | [NVIDIA Marketplace](https://marketplace.nvidia.com/en-us/consumer/graphics-cards/) | Current-price / availability handoff only |

## Verified product snapshot

| Model | CUDA | AI TOPS | RT TFLOPS | Base / boost | Memory | Bus | Bandwidth | TGP | System power | US launch MSRP |
| --- | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | ---: |
| RTX 5060 | 3,840 | 614 | 58 | 2.28 / 2.50 GHz | 8 GB GDDR7 | 128-bit | 448 GB/s | 145 W | 550 W | $299 |
| RTX 5070 | 6,144 | 988 | 94 | 2.33 / 2.51 GHz | 12 GB GDDR7 | 192-bit | 672 GB/s | 250 W | 650 W | $549 |
| RTX 5080 | 10,752 | 1,801 | 171 | 2.30 / 2.62 GHz | 16 GB GDDR7 | 256-bit | 960 GB/s | 360 W | 850 W | $999 |
| RTX 5090 | 21,760 | 3,352 | 318 | 2.01 / 2.41 GHz | 32 GB GDDR7 | 512-bit | 1,792 GB/s | 575 W | 1,000 W | $1,999 |

RTX 5060 dimensions and slot count are shown as “Varies by manufacturer”
because NVIDIA does not list a Founders Edition. RTX 5070/5080/5090 dimensions
refer to the NVIDIA Founders Edition/reference listing and can differ for
partner cards.

## Partner-design research

These first-party board-partner pages inform only the independent procedural
exterior reconstructions. They are not used as sources for NVIDIA base-GPU
clocks, CUDA counts, Founders Edition dimensions, power or launch MSRP.

| Reconstruction | Official board-partner source | Public design cues used |
| --- | --- | --- |
| ASUS Prime RTX 5060 OC | [ASUS Prime RTX 5060 OC 8GB](https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rtx5060-o8g/) | Restrained graphite shroud, triple Axial-tech fan layout, vented backplate and compact proportions |
| MSI RTX 5070 Gaming Trio OC | [MSI RTX 5070 12G Gaming Trio OC](https://www.msi.com/Graphics-Card/GeForce-RTX-5070-12G-GAMING-TRIO-OC) | Angular layered shroud, TRI FROZR 4 / STORMFORCE cooling and controlled violet/cyan lighting |
| ASUS TUF Gaming RTX 5080 OC | [ASUS TUF RTX 5080 OC 16GB](https://www.asus.com/us/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx5080-o16g-gaming/) | Armored gunmetal construction, reinforced corner plates and rugged triple-fan language |
| MSI RTX 5090 Gaming Trio OC | [MSI RTX 5090 32G Gaming Trio OC](https://www.msi.com/Graphics-Card/GeForce-RTX-5090-32G-GAMING-TRIO-OC) | Larger Gaming Trio proportions, sharp exterior layers, vented backplate and violet/cyan lighting |

No manufacturer image, video, CAD or 3D mesh is copied into the project.

## Technology sources

| Topic | Official source |
| --- | --- |
| DLSS 4.5, Dynamic Multi Frame Generation, Ray Reconstruction, Super Resolution and DLAA | [NVIDIA DLSS](https://www.nvidia.com/en-us/geforce/technologies/dlss/) |
| RTX, ray tracing, path tracing and neural rendering | [NVIDIA RTX](https://www.nvidia.com/en-us/geforce/rtx/) |
| NVIDIA Reflex 2 and Frame Warp | [NVIDIA Reflex](https://www.nvidia.com/en-us/geforce/technologies/reflex/) |
| Blackwell and RTX Neural Shaders | [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics) |
| NVIDIA Studio | [NVIDIA Studio](https://www.nvidia.com/en-us/studio/) |
| NVIDIA Broadcast | [NVIDIA Broadcast](https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/) |
| NVIDIA ACE | [NVIDIA ACE](https://developer.nvidia.com/ace-for-games) |

## Provenance implementation

`data/gpus.ts` stores a `provenance` entry for every product field and
`sharedProvenance` for every shared specification. Each entry includes the
source URL and `2026-07-29` access date. This keeps citations auditable without
duplicating marketing text inside UI components.
