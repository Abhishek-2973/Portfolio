# Abhishek — Developer Portfolio

Built with React, Vite, GSAP and JavaScript.

## Requirements

Node.js 22.12 or newer.

## Start locally

    npm install
    npm run dev

## Production build

    npm run build

## Preview production build

    npm run preview

## Generate a source code ZIP

    npm run zip

The generated ZIP excludes node_modules, dist and .env files.

## Editing personal details

Edit:

    src/data/profile.js

## Editing projects

Edit:

    src/data/projects.js

Use your real project repository and deployed website URLs
in the github and live properties.

## Editing skills

    src/data/skills.js

## Editing education

    src/data/education.js

## Changing the design

    src/styles/variables.css

## Adding your resume

Place your PDF inside:

    public/resume/Abhishek-Resume.pdf

Then change resumeReady to true in profile.js.

## Adding your portrait

Place your photo in:

    public/images/profile.webp

Then update the portrait field in profile.js to:

    /images/profile.webp

## Project screenshots

Place the images in public/images and update the
image property in the relevant project object.

## Deployment

Netlify build command: npm run build

Publish directory: dist

The included netlify.toml handles React Router page refreshes.

## Notes

The embedded project demonstrations are independent frontend
previews, not connections to the original deployed applications.

The Interview IQ sample uses prewritten questions.
The workflow board stores its demonstration state locally.
The sorting demo implements bubble sort.
