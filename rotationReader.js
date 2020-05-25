AFRAME.registerComponent('rotation-reader', {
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
    
//     function getHue(position) {
//       const x = position.x
//       if (x > 360) {
//         return 360
//       } else if (x < 0) {
//         const absX = Math.abs(x)
//         return absX > 360 ? 360 : absX
//       } else {
//         return x
//       }
//     }
    
//     function getSaturation(position) {
//       const z = Math.round(position.z)
//       let result = 0
//       if (z > 100) {
//         result = 100 - (100 - Math.abs(z))
//       } else if (z < 0) {
//         result = 100 - (100 -Math.abs(z))
//       }else {
//         result = z
//       }
//       return result > 100 ? 100 : result;
//     }
    
//     function getLightness(position) {
//       const y = Math.round(position.y + 50)
//       if (y > 100) {
//         return 100
//       } else if (y < 0) {
//         return 0
//       } else {
//         return y
//       }
//     }
    
    
    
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