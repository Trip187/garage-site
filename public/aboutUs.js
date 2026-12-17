$(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          $(entry.target).addClass("in-view");
        } else {
          $(entry.target).removeClass("in-view");
        }
      });
    },
    { threshold: 0.1 },
  );

  $(
    ".animate-on-scroll,.animate-header-on-scroll, .animate,.para1about_Text,.para2about_Text,.para3about_Text,.para4about_Text, in-view",
  ).each(function () {
    observer.observe(this);
  });
});
