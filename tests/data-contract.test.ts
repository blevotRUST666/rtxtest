import assert from "node:assert/strict";
import test from "node:test";
import {
  accessedAt,
  gpus,
  officialSources,
  sharedProvenance,
  sharedSpecs,
} from "../data/gpus.ts";

const expected = [
  {
    slug: "rtx-5060",
    cudaCores: 3840,
    aiTops: 614,
    vram: "8 GB GDDR7",
    launchMsrp: 299,
  },
  {
    slug: "rtx-5070",
    cudaCores: 6144,
    aiTops: 988,
    vram: "12 GB GDDR7",
    launchMsrp: 549,
  },
  {
    slug: "rtx-5080",
    cudaCores: 10752,
    aiTops: 1801,
    vram: "16 GB GDDR7",
    launchMsrp: 999,
  },
  {
    slug: "rtx-5090",
    cudaCores: 21760,
    aiTops: 3352,
    vram: "32 GB GDDR7",
    launchMsrp: 1999,
  },
] as const;

test("contains exactly the four required desktop GPUs", () => {
  assert.deepEqual(
    gpus.map(({ slug, cudaCores, aiTops, vram, launchMsrp }) => ({
      slug,
      cudaCores,
      aiTops,
      vram,
      launchMsrp,
    })),
    expected,
  );
});

test("keeps official provenance for every displayed product field", () => {
  for (const gpu of gpus) {
    assert.ok(gpu.sourceUrl.startsWith("https://www.nvidia.com/"));
    for (const source of Object.values(gpu.provenance)) {
      assert.equal(source.sourceUrl, gpu.sourceUrl);
      assert.equal(source.accessedAt, accessedAt);
    }
  }
});

test("separates shared CUDA and comparison sources", () => {
  assert.equal(sharedSpecs.cudaCapability, "12.0");
  assert.equal(sharedProvenance.cudaCapability.sourceUrl, officialSources.cuda);
  assert.equal(sharedProvenance.architecture.sourceUrl, officialSources.compare);
});

test("does not claim an RTX 5060 Founders Edition", () => {
  const rtx5060 = gpus.find((gpu) => gpu.slug === "rtx-5060");
  assert.ok(rtx5060);
  assert.equal(rtx5060.foundersEdition, false);
  assert.equal(rtx5060.dimensions, "Varies by manufacturer");
});

test("keeps partner-design reconstruction metadata separate from official GPU data", () => {
  for (const gpu of gpus) {
    assert.match(gpu.boardDesign.modelName, new RegExp(gpu.model.replace("RTX ", "RTX ")));
    assert.ok(["ASUS", "MSI"].includes(gpu.boardDesign.brand));
    assert.ok(
      gpu.boardDesign.officialUrl.includes("asus.com") ||
        gpu.boardDesign.officialUrl.includes("msi.com"),
    );
    assert.equal(gpu.boardDesign.sourceAccessedAt, accessedAt);
    assert.ok(
      !gpu.provenance.model.sourceUrl.includes(
        gpu.boardDesign.brand.toLowerCase(),
      ),
    );
  }
});
