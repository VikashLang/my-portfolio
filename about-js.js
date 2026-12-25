document.addEventListener('DOMContentLoaded',() => {
gsap.registerPlugin(ScrollTrigger,SplitText)
const childSplit = new SplitText(".skill-class", {
  type: "lines",
  linesClass: "split-child",
  mask:'lines'
});


gsap.from(childSplit.lines, {
  duration: 1.5,
  delay:0.8,
  yPercent: 100,
  ease: "power4",
  stagger: 0.1,

})
const split= SplitText.create('.about-content p,.skill-content li,.back-button',{
  type:'words',
  wordsClass:'word'
})
})
