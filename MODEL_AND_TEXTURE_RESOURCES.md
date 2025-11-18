# 3D Model & Texture Resources

## **🌟 Best Free Resources**

### **Poly Haven (polyhaven.com)**
**THE BEST** - Professional quality, 100% free (CC0 license)
- HDR environments: https://polyhaven.com/hdris
- PBR textures: https://polyhaven.com/textures
- 3D models: https://polyhaven.com/models

**What to download:**
- HDRIs: 1k or 2k resolution, `.hdr` format
- Textures: 2k resolution, download ALL maps (Color, Normal, Roughness, Displacement, AO)
- Models: `.gltf` or `.glb` format preferred

---

### **ambientCG (ambientcg.com)**
High-quality PBR textures, CC0 license
- Excellent ground materials (concrete, asphalt, gravel)
- Good variety of architectural textures
- Download all PBR maps

---

### **Sketchfab (sketchfab.com)**
3D models - filter by "Downloadable" and "CC" licenses
- Search with filters: Free, Downloadable
- Export as `.gltf` or `.glb`
- Good for props, furniture, vehicles

---

### **CGTrader (cgtrader.com)**
Mix of free and paid models
- Filter by "Free"
- Download as `.gltf`, `.glb`, `.fbx`, or `.obj`

---

### **TurboSquid (turbosquid.com)**
Professional models (mostly paid, some free)
- Filter by "Free"
- High quality for hero assets

---

### **Free3D (free3d.com)**
Large collection of free models
- Quality varies
- Check license before commercial use

---

## **📁 File Formats**

### **HDR Environments**
- **Format:** `.hdr` or `.exr`
- **Resolution:** 1k (1024x512) or 2k (2048x1024) recommended
  - 1k = faster loading, good for web
  - 2k = better quality, larger files
  - 4k+ = overkill for web, very slow
- **Where to place:** `/frontend/public/textures/hdri/`

---

### **PBR Textures**
**Required Maps:**
1. **Color/Diffuse/Albedo** - `.jpg` or `.png`
   - The base color of the material
   
2. **Normal Map** - `.jpg` or `.png`
   - Use **NormalGL** format for Three.js (not DirectX)
   - Adds surface detail without geometry
   
3. **Roughness** - `.jpg`
   - Controls how shiny/matte the surface is
   - Black = mirror, White = completely rough

**Optional Maps:**
4. **Metalness** - `.jpg`
   - Black = non-metal, White = pure metal
   
5. **Ambient Occlusion (AO)** - `.jpg`
   - Adds depth in crevices
   
6. **Displacement/Height** - `.jpg`
   - For actual geometry displacement (expensive)

**Resolution:** 1k or 2k recommended
- 1k = 1024x1024 pixels
- 2k = 2048x2048 pixels

**Where to place:** `/frontend/public/textures/ground/[material-name]/`

**Naming convention:**
```
/textures/ground/grass/
  - Grass004_1K-JPG_Color.jpg
  - Grass004_1K-JPG_NormalGL.jpg
  - Grass004_1K-JPG_Roughness.jpg
  - Grass004_1K-JPG_AmbientOcclusion.jpg
```

---

### **3D Models**

**Best Formats for Three.js:**
1. **`.gltf` + `.bin`** (recommended)
   - Open standard
   - Supports animations, materials, textures
   - Human-readable JSON
   
2. **`.glb`** (recommended)
   - Binary version of GLTF
   - Single file (easier to manage)
   - Everything embedded
   
3. **`.fbx`** (needs conversion)
   - Industry standard
   - Convert to GLTF using: https://products.aspose.app/3d/conversion/fbx-to-gltf
   
4. **`.obj` + `.mtl`** (basic)
   - Simple geometry only
   - No animations
   - Widely supported

**Avoid:**
- `.blend` (Blender native - not web compatible)
- `.max`, `.c4d` (proprietary software formats)

**Where to place:** `/frontend/public/models/[model-name]/`

---

## **🎨 Texture Settings for Three.js**

### **Ground Textures - Typical Settings:**
```javascript
// Repeat texture to cover large area
texture.repeat.set(20, 20)
texture.wrapS = THREE.RepeatWrapping
texture.wrapT = THREE.RepeatWrapping

// For normal maps
normalMap.encoding = THREE.LinearEncoding
```

### **HDR Environments:**
```javascript
// Load as environment map
scene.environment = hdrTexture
scene.background = hdrTexture

// Set encoding
hdrTexture.mapping = THREE.EquirectangularReflectionMapping
```

---

## **📐 Resolution Guidelines**

### **For Web Performance:**
| Asset Type | Recommended Size | Max Size | Why |
|------------|------------------|----------|-----|
| Ground texture | 1k-2k | 2k | Repeated, less detail needed |
| HDRI | 1k | 2k | Background, blurred anyway |
| Container texture | 2k | 4k | Close-up hero asset |
| Prop models | <5MB | 10MB | Background context |
| Container model | <10MB | 20MB | Hero asset |

**Total scene budget:** Aim for <50MB total assets

---

## **🔍 Search Keywords**

### **For Ground Textures:**
- "grass field outdoor"
- "concrete rough worn"
- "asphalt cracked"
- "gravel ground"
- "wood deck planks"
- "paving stone"
- "dirt ground"

### **For HDRIs:**
- "outdoor sky clouds"
- "urban city street"
- "park trees"
- "sunset golden hour"
- "overcast cloudy"
- "night street lights"
- "industrial warehouse"

### **For Props:**
- "low poly tree"
- "simple bench"
- "event tent"
- "festival barrier"
- "outdoor furniture"
- "human scale figure"

---

## **⚡ Quick Checklist**

When downloading textures:
- [ ] Download **all PBR maps** (Color, Normal, Roughness, AO)
- [ ] Choose **NormalGL** not NormalDX
- [ ] Get **1k or 2k** resolution
- [ ] Prefer **JPG** for smaller files (PNG if transparency needed)

When downloading HDRIs:
- [ ] Download **1k resolution** `.hdr` file
- [ ] Check preview to match your scene mood
- [ ] Get variety (outdoor, urban, sunset, night)

When downloading models:
- [ ] Download **GLTF/GLB** format
- [ ] Check poly count (<100k for props, <200k for heroes)
- [ ] Verify license allows commercial use
- [ ] Test in viewer before integrating

---

## **🛠️ Conversion Tools**

**Convert FBX/OBJ to GLTF:**
- Online: https://products.aspose.app/3d/conversion
- Blender: File → Export → glTF 2.0
- Online viewer/converter: https://gltf.report/

**Resize Textures:**
- Photoshop / GIMP
- Online: https://www.iloveimg.com/resize-image
- Bulk: XnConvert (free desktop app)

**Compress Textures:**
- TinyPNG: https://tinypng.com/ (lossy)
- Squoosh: https://squoosh.app/ (choose quality)

---

## **📝 License Notes**

**CC0 (Public Domain):**
- Use anywhere, no attribution needed
- Poly Haven, ambientCG use this
- Best for commercial projects

**Creative Commons (CC-BY):**
- Free to use, attribution required
- Check specific version (CC-BY, CC-BY-SA, etc.)

**Royalty-Free:**
- One-time purchase, use forever
- Read license terms carefully

**Always check license before commercial use!**

---

## **Current Project Structure**

```
/frontend/public/
├── textures/
│   ├── hdri/
│   │   ├── venice_sunset_1k.hdr
│   │   ├── forest_slope_1k.hdr
│   │   └── urban_night_1k.hdr
│   └── ground/
│       ├── grass/
│       │   ├── Grass004_1K-JPG_Color.jpg
│       │   ├── Grass004_1K-JPG_NormalGL.jpg
│       │   ├── Grass004_1K-JPG_Roughness.jpg
│       │   └── Grass004_1K-JPG_AmbientOcclusion.jpg
│       ├── asphalt/
│       ├── sand/
│       └── gravel/
└── models/
    └── container/
        └── container1/
            └── Cargo Container.gltf
```

---

**Last Updated:** 2025-11-18
