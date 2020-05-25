import convert from "color-convert"

const osc = new Tone.OmniOscillator().toMaster()

AFRAME.registerComponent('rotation-reader', {
  
  init: function() {
  },
  
  startSynth: function() {
  },
  
  updateSynth: function() {
    
  },
  
  getFrequency: function() {
    
  },
  
  tick: function () {
    // `this.el` is the element.
    // `object3D` is the three.js object.

    // `rotation` is a three.js Euler using radians. `quaternion` also available.
    // console.log(this.el.object3D.rotation);
    function scale(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

    // `position` is a three.js Vector3.
    const position = this.el.object3D.position
        
    function getHueMod(position) {
      return Math.abs(position.x)
    }
    
    function getSaturationMod(position) {
      return Math.round(Math.abs(position.z))
    }
    
    function getLightnessMod(position) {
      return Math.round(Math.abs(position.y + 50))
    }
    
    const hslColor = `hsl(${getHueMod(position)}, ${100}%, ${getLightnessMod(position)}%)`
    
    console.log(hslColor)
    
    document.querySelector('a-scene').setAttribute('background', `color: ${hslColor}`)
    
    
    const planes = document.querySelectorAll('a-plane')
    planes.forEach(plane => plane.setAttribute('color', hslColor))
  }
});



// if over 100
/*
101 should be 99

100 - (101 % 100)


80 should be 80

100 - (100 % 80)

*/