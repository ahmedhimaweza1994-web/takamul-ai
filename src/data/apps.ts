export interface HiggsfieldApp {
  href: string;
  title: string;
  description: string;
  videoUrl: string | null;
  posterUrl: string | null;
  imageUrl: string | null;
}

export interface AppCategory {
  category: string;
  apps: HiggsfieldApp[];
}

export const appsDataByCategory: AppCategory[] = [
    {
        "category": "Camera & Motion",
        "apps": [
            {
                "title": "Angles 2.0",
                "href": "/app/angles",
                "description": "Generate any angle view for any image in seconds",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/29dc499c-84a0-43c3-8c6b-1e278a6cc474.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/87357c00-b9ff-41e2-8016-d37db2b31dda.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/87357c00-b9ff-41e2-8016-d37db2b31dda.webp"
            },
            {
                "title": "Shots",
                "href": "/app/shots",
                "description": "9 unique shots from one image",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/3ca44a57-7d68-4956-9ae9-d05dd6d233b7.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/8345d971-f97f-48c1-9ce6-2e600303d4c6.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/8345d971-f97f-48c1-9ce6-2e600303d4c6.webp"
            },
            {
                "title": "Transitions",
                "href": "/app/transitions",
                "description": "Create seamless transitions between any shots effortlessly",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/e4c366d4-f237-4f07-bd86-5b77808fafe6.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/e69b0e22-a7ea-4f3b-ab81-f90be470a376.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/e69b0e22-a7ea-4f3b-ab81-f90be470a376.webp"
            },
            {
                "title": "What's Next?",
                "href": "/app/whats-next",
                "description": "Explore 8 narrative possibilities from 1 scene",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/5600ef95-0305-4b8a-b407-dfa6f5d1f73d.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/8d0d5b70-1e19-45d8-a08a-607df8143b4e.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/8d0d5b70-1e19-45d8-a08a-607df8143b4e.webp"
            },
            {
                "title": "Behind the Scenes",
                "href": "/app/behind-the-scenes",
                "description": "Turn photos into behind-the-scenes videos",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/7655f6d8-6f18-493f-9990-488c447b42de.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/ea06ae2c-f931-49f6-bc17-0e5c95660cff.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/ea06ae2c-f931-49f6-bc17-0e5c95660cff.webp"
            }
        ]
    },
    {
        "category": "Enhance & Style",
        "apps": [
            {
                "title": "Skin Enhancer",
                "href": "/app/skin-enhancer",
                "description": "Natural, realistic skin textures",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/fb84f803-64b0-4259-b9a3-b2fc57073da4.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/8223c0ec-6b92-42d0-832b-9b4ed00fb046.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/8223c0ec-6b92-42d0-832b-9b4ed00fb046.webp"
            },
            {
                "title": "AI Stylist",
                "href": "/app/ai-stylist",
                "description": "Your AI fitting room. Try everything on — instantly",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/bb9d59e1-0493-4031-a97d-27fc7f660c89.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/94bc1825-8bcc-4355-be98-1efd1b11773a.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/94bc1825-8bcc-4355-be98-1efd1b11773a.webp"
            },
            {
                "title": "Relight",
                "href": "/app/relight",
                "description": "Adjust lighting position, color, and brightness",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/ff6c6ba0-3c47-416a-a473-e2b2bd425160.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/a838d9d6-5840-4d8c-a66b-b6deb090be56.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/a838d9d6-5840-4d8c-a66b-b6deb090be56.webp"
            },
            {
                "title": "Outfit Swap",
                "href": "/app/outfit-swap",
                "description": "Try on any outfit with a single photo upload",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/da91da29-9fc7-41fd-a99d-b07e4bb010b6.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/dcafc3f9-a87a-41ec-8ef8-f5443a0a7315.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/dcafc3f9-a87a-41ec-8ef8-f5443a0a7315.webp"
            },
            {
                "title": "Style Snap",
                "href": "/app/style-snap",
                "description": "Transform your look with instant style variations",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/979a9eda-8eb0-4d0f-9a45-b44d2fca9088.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/9dfbd5d1-95a2-4308-bedf-795d1bcdac3c.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/9dfbd5d1-95a2-4308-bedf-795d1bcdac3c.webp"
            }
        ]
    },
    {
        "category": "Face & Identity",
        "apps": [
            {
                "title": "Character Swap 2.0",
                "href": "/app/character-swap",
                "description": "Swap characters in your image with a single click",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/5a17fdb6-88b3-4588-809c-0b7af087ca1c.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/7a71628b-3cb3-443b-bd96-5f0a75425575.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/7a71628b-3cb3-443b-bd96-5f0a75425575.webp"
            },
            {
                "title": "Face Swap",
                "href": "/app/face-swap",
                "description": "The best instant AI face swap technology for photos",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/2e53be4f-3594-47ce-a5f6-89c627d14be6.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/6867071b-8505-4c06-b23f-aa4c686d7cfb.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/6867071b-8505-4c06-b23f-aa4c686d7cfb.webp"
            },
            {
                "title": "Recast",
                "href": "/app/recast",
                "description": "Industry-leading character swap for any video in seconds",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/16af5e9e-270f-4b0f-b1c2-0c448c5d31ef.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/e184f451-2a79-443f-8e17-d7b24e0d2e21.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/e184f451-2a79-443f-8e17-d7b24e0d2e21.webp"
            },
            {
                "title": "Video Face Swap",
                "href": "/app/video-face-swap",
                "description": "Best-in-class face swapping technology for any video",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/74bacb16-640c-4917-a795-6d23dee78c7b.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/93061c78-4d36-4346-a244-14129833fe28.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/93061c78-4d36-4346-a244-14129833fe28.webp"
            },
            {
                "title": "Commercial Faces",
                "href": "/app/commercial-faces",
                "description": "Empower your digital identity with professional face transformations",
                "videoUrl": null,
                "posterUrl": null,
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/card/80ab567c-104c-4724-99aa-3cea5114e64c.webp"
            }
        ]
    },
    {
        "category": "Video Editing",
        "apps": [
            {
                "title": "ClipCut",
                "href": "/app/clipcut",
                "description": "Turn One Selfie Into an Instant Outfit Reel",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/6cb9d72c-1661-4d51-8968-9d6420ef4a54.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/d2f82a7a-e475-4e7d-9ab3-2880f5187e11.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/d2f82a7a-e475-4e7d-9ab3-2880f5187e11.webp"
            },
            {
                "title": "Urban Cuts",
                "href": "/app/urban-cuts",
                "description": "Next-gen beat-synced AI outfit videos",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/57b32b6b-93e0-4d47-976a-e698b3e99933.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/95457a9a-e2e7-4c7f-a9b9-f0ef0e8ea38e.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/95457a9a-e2e7-4c7f-a9b9-f0ef0e8ea38e.webp"
            },
            {
                "title": "Breakdown",
                "href": "/app/breakdown",
                "description": "Split any image into its individual components",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/776a0c62-9450-48d6-84e5-cffa5ae71944.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/4e59cfff-ccde-4435-80bf-47c3dc6fa4b5.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/4e59cfff-ccde-4435-80bf-47c3dc6fa4b5.webp"
            },
            {
                "title": "Japanese Show",
                "href": "/app/japanese-show",
                "description": "Turn your photo into a retro 4-panel TV show scene",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/ed80a540-7797-48e1-9b51-1e6f2b065f03.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/c60898bf-4df1-45be-971f-a18cfbac06dc.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/c60898bf-4df1-45be-971f-a18cfbac06dc.webp"
            },
            {
                "title": "Sticker Match Cut",
                "href": "/app/sticker-matchcut",
                "description": "Turn any clip into a sparkling sticker animation",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/d147f5e2-0c9f-465c-9f5e-9edd142d1408.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/3e73bdb5-e380-4058-9f66-f77161bf363b.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/3e73bdb5-e380-4058-9f66-f77161bf363b.webp"
            }
        ]
    },
    {
        "category": "Ads & Products",
        "apps": [
            {
                "title": "Click to Ad",
                "href": "/app/link-to-video-ad",
                "description": "Turn product links into UGC and professional video ads",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/c75be66a-b6a9-4cfb-add1-d2a98fa78080.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/f2fca274-d36e-42cf-aff7-dcf787031553.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/f2fca274-d36e-42cf-aff7-dcf787031553.webp"
            },
            {
                "title": "Billboard Ad",
                "href": "/app/billboard",
                "description": "Turn your photo into a massive billboard takeover",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/a5928bf1-8cca-4f11-80c1-d48602facf5a.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/552a98ef-7b13-4cbb-8263-6de84addff79.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/552a98ef-7b13-4cbb-8263-6de84addff79.webp"
            },
            {
                "title": "Bullet Time Scene",
                "href": "/app/bullet-time-scene",
                "description": "Spin around your product with dynamic adaptive backgrounds",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/5182d536-02e5-44bb-9444-d947fa4df234.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/0adbc3f9-335c-4c64-8d9e-14b5fa8de146.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/0adbc3f9-335c-4c64-8d9e-14b5fa8de146.webp"
            },
            {
                "title": "Truck Ad",
                "href": "/app/truck-ad",
                "description": "Showcase your brand on a moving truck billboard",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/030c784c-6618-430b-a4d6-e024e9f7973e.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/8e7cb94c-df6b-4bb4-b5c7-18c0a390b7be.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/8e7cb94c-df6b-4bb4-b5c7-18c0a390b7be.webp"
            },
            {
                "title": "Bullet Time White",
                "href": "/app/bullet-time-white",
                "description": "Spin around your product on a clean white background",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/ecb5c476-ea40-4c4e-acf6-ac582456c665.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/0d73cdbc-4922-42b7-af70-1f43476594f5.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/0d73cdbc-4922-42b7-af70-1f43476594f5.webp"
            }
        ]
    },
    {
        "category": "Games & Characters",
        "apps": [
            {
                "title": "Game Dump",
                "href": "/app/game-dump",
                "description": "Transform yourself into 12 iconic video game styles",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/0ad89b45-e725-4bba-8a78-f81d22be4a65.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/adb6ff61-c833-4cbf-bc5b-bae5319cdefc.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/adb6ff61-c833-4cbf-bc5b-bae5319cdefc.webp"
            },
            {
                "title": "Nano Strike",
                "href": "/app/nano-strike",
                "description": "Turn you or your crew into tactical shooters",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/d22585d2-2f1b-4819-af1b-778e734596d8.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/f8f91834-382e-4ed7-8792-f2f723e84b1a.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/f8f91834-382e-4ed7-8792-f2f723e84b1a.webp"
            },
            {
                "title": "Nano Theft",
                "href": "/app/nano-theft",
                "description": "See yourself in a realistic open-world game style",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/00529da2-6509-4ad8-a51d-f4000e819fc5.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/5482ff45-5db7-458d-825a-5098b0ae3c75.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/5482ff45-5db7-458d-825a-5098b0ae3c75.webp"
            },
            {
                "title": "Simlife",
                "href": "/app/simlife",
                "description": "Transform yourself into a stylized life simulation character",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/eeb5eb4f-f5a1-4462-8b10-a65e95c1332c.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/edf8e6b6-0ed3-46dc-bf49-075f2799ac3f.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/edf8e6b6-0ed3-46dc-bf49-075f2799ac3f.webp"
            },
            {
                "title": "Plushies",
                "href": "/app/plushies",
                "description": "Transform any photo into an adorable plushie-style animation",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/206ff054-fbe2-4edd-b5d2-60d60cfe4698.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/3e84cb70-1e38-4780-ba30-b1ffb05cea9b.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/3e84cb70-1e38-4780-ba30-b1ffb05cea9b.webp"
            }
        ]
    },
    {
        "category": "Extras",
        "apps": [
            {
                "title": "Micro-Beasts",
                "href": "/app/surrounded-by-animals",
                "description": "Surround yourself with cute animals",
                "videoUrl": null,
                "posterUrl": null,
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/card/c0649640-6780-4c73-bd3c-89174cb43f1a.webp"
            },
            {
                "title": "Signboard",
                "href": "/app/signboard",
                "description": "See yourself on a stylish mural",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/1d3aaf49-8cfd-4f17-b562-80b2fd460ee2.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/dc08c526-a36c-45de-93c7-2a2595e4551c.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/dc08c526-a36c-45de-93c7-2a2595e4551c.webp"
            },
            {
                "title": "Paint App",
                "href": "/app/paint-app",
                "description": "Transform your photo into retro paint app art",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/8d075a6e-8ff9-4286-8aad-40560a11c033.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/b7db644e-9e07-4a05-9887-501ddc9e8291.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/b7db644e-9e07-4a05-9887-501ddc9e8291.webp"
            }
        ]
    },
    {
        "category": "Trending Templates",
        "apps": [
            {
                "title": "On fire",
                "href": "/app/this-is-fine",
                "description": "Turn your photo into the iconic \"This is Fine\" meme",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/bb46db2f-2fd7-4095-8bd8-743e29822ae2.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/57d3f049-a913-49e0-b672-a13852db4666.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/57d3f049-a913-49e0-b672-a13852db4666.webp"
            },
            {
                "title": "Skibidi",
                "href": "/app/skibidi",
                "description": "Turn your photo into the Skibidi toilet meme",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/203e9f9c-2fb9-4e08-bc29-e7a749018f31.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/9b8ac314-f6dc-4eaf-848d-404b632fdb22.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/9b8ac314-f6dc-4eaf-848d-404b632fdb22.webp"
            },
            {
                "title": "Mukbang",
                "href": "/app/mukbang",
                "description": "Transform your photo into a viral eating show",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/489c8e06-2943-4cfe-a235-d50e75d6a753.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/4914bcb2-1c53-487a-967b-f47fcc424ce7.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/4914bcb2-1c53-487a-967b-f47fcc424ce7.webp"
            },
            {
                "title": "Cloud Surf",
                "href": "/app/cloud-surf",
                "description": "Turn your photo into a dreamy pink cloud surfing scene",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/b6534cb6-7828-4797-bd31-987486aa1699.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/21a972a7-0c4b-4e70-9a8c-941ac6c756d1.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/21a972a7-0c4b-4e70-9a8c-941ac6c756d1.webp"
            },
            {
                "title": "Idol",
                "href": "/app/idol",
                "description": "Transform your photo into a K-pop idol moment",
                "videoUrl": "https://cdn.higgsfield.ai/application_main/09f4b2b8-52c1-4faa-87b4-9d92671b4838.mp4",
                "posterUrl": "https://cdn.higgsfield.ai/application_main/b42bbe3a-a646-41d0-b481-3dc97c221c8a.webp",
                "imageUrl": "/cdn-cgi/image/fit=scale-down,format=webp,onerror=redirect,width=1920,quality=85/https://cdn.higgsfield.ai/application_main/b42bbe3a-a646-41d0-b481-3dc97c221c8a.webp"
            }
        ]
    }
];
