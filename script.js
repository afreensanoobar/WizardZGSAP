function page1Animation() {
  var tl = gsap.timeline();

  tl.from(" nav h1 ,nav h4, nav button", {
    duration: 0.7,
    y: -30,
    opacity: 0,
    delay: 0.5,
    stagger: 0.15,
  });
  // gsap.from(" ", {
  //   duration: 1,
  //   y: -30,
  //   opacity: 0,
  //   delay: 1,
  // });

  tl.from(".center-part1 h1", {
    duration: 0.5,
    x: -300,
    opacity: 0,
  });

  tl.from(".center-part1 p", {
    duration: 0.4,
    x: -100,
    opacity: 0,
  });
  tl.from(
    ".center-part1 button",
    {
      duration: 0.4,
      x: -100,
      opacity: 0,
    },
    "-=0.2"
  );
  tl.from(
    ".center-part2 img",
    {
      duration: 0.5,
      opacity: 0,
      x: 200,
    },
    "=-0.3"
  );

  tl.from(".section1bottom img", {
    duration: 0.6,
    opacity: 0,
    stagger: 0.15,
    y: 30,
  });
}
function page2Animation() {
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".section2",
      scroller: "body",
      markers: true,
      start: "top 50%",
      end: " bottom -40%",

      scrub: 2,
    },
  });

  tl2.from(".services", {
    x: -200,
    opacity: 0,
    duration: 1,
  });

  //line1
  tl2.from(
    ".elem.line1.left",
    {
      x: -500,
      opacity: 0,
      duration: 2,
      ease: "power2.out",
    },
    "anim1"
  );
  tl2.from(
    ".elem.line1.right",
    {
      x: 500,
      opacity: 0,
      duration: 2,
      ease: "power2.out",
    },
    "anim1"
  );

  //line2
  tl2.from(
    ".elem.line2.left",
    {
      x: -300,
      opacity: 0,
      duration: 1,
    },
    "anim2"
  );
  tl2.from(
    ".elem.line2.right",
    {
      x: 300,
      opacity: 0,
      duration: 1,
    },
    "anim2"
  );
}
page1Animation();

page2Animation();
