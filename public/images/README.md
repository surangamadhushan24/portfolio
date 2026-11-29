# Adding Images to Your Portfolio

Place your image files inside this `public/images/` folder, then reference them in `src/data/portfolio.ts`:

1. **Profile Portrait** (`Hero` section):
   - Save your photo as `public/images/profile.jpg` (or `.png` / `.webp`)
   - Set `avatar: "/images/profile.jpg"` in `personalInfo`

2. **Gallery Images** (`Gallery & Visuals` section):
   - Save your images as `public/images/gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg` (or add more items to the `gallery` array)
   - Set each item's `src` to `"/images/gallery-1.jpg"`, etc.

3. **Project Screenshots** (`Projects` section):
   - Save screenshots inside `public/images/projects/`
   - Add entries to a project's `images` array:
     `images: [{ src: "/images/projects/caremate.png", alt: "CareMate UI", caption: "Patient & Doctor portal" }]`
