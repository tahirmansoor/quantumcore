// Respect users who prefer reduced motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Guard if GSAP didn’t load for some reason
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);

    // Select all service rows (both normal and reverse)
    const blocks = document.querySelectorAll(".Services_Sec .Serv_Content, .Services_Sec .Serv_Content_reverse");

    blocks.forEach((block) => {
      const isReverse = block.classList.contains("Serv_Content_reverse");
      const img = block.querySelector(".Serv_Img");
      const content = block.querySelector(".serv_box_content");

      // If structure is unexpected, skip
      if (!img || !content) return;

      if (prefersReduced) {
        // No motion: just ensure visible
        gsap.set([img, content], { opacity: 1, clearProps: "all" });
        return;
      }

      // From which side should elements slide?
      const fromXImg = isReverse ? 80 : -80;     // image slides from right in reverse rows
      const fromXText = isReverse ? -80 : 80;    // text slides from left in reverse rows

      // Create a timeline per block
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: block,
          start: "top 80%",       // when top of block hits 80% of viewport
          end: "bottom 40%",
          toggleActions: "play none none reverse", // play on enter, reverse on leave (change to 'play none none none' for once)
          // scrub: true, // uncomment for scrubby animation tied to scroll
        }
      });

      // Set initial state (no flashes)
      gsap.set(img, { opacity: 0, x: fromXImg });
      gsap.set(content, { opacity: 0, x: fromXText });

      // Animate in
      tl.to(img, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out"
      })
      .to(content, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.5"); // overlap

      // Optional: subtle lift/parallax while in view
      tl.add(gsap.to(block, {
        y: -6,
        ease: "none",
        scrollTrigger: {
          trigger: block,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }), 0);
    });

    // Stagger reveal of headings & paragraphs inside content for extra polish
    const contentItems = document.querySelectorAll(".Services_Sec .serv_box_content");
    contentItems.forEach((wrap) => {
      if (prefersReduced) return;
      const parts = wrap.querySelectorAll("h3, p, a");
      gsap.set(parts, { opacity: 0, y: 16 });

      ScrollTrigger.create({
        trigger: wrap,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(parts, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08
          });
        }
      });
    });
  } else {
    console.warn("GSAP not loaded.");
  }