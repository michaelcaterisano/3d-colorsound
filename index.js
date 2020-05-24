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
    
    function getHue(position) {
      const x = position.x
 
      if (x > 360) {
        return 360
      } else if (x < 0) {
        const absX = Math.abs(x)
        return absX > 360 ? 360 : absX
      } else {
        return x
      }
    }
    
    function getSaturation(position) {
      const z = Math.round(position.z + 50)
      if (z > 100) {
        return 100 - z
      } else if (z < 0) {
        return 0
      } else {
        return z
      }
    }
    
    function getLightness(position) {
      const y = Math.round(position.y + 50)
      if (y > 100) {
        return 100
      } else if (y < 0) {
        return 0
      } else {
        return y
      }
    }
    
    const hslColor = `hsl(${getHue(position)}, ${getSaturation(position)}%, ${getLightness(position)}%)`
    
    console.log(hslColor)
    
    document.querySelector('a-scene').setAttribute('background', `color: ${hslColor}`)
    //document.querySelector('a-plane').setAttribute('color', hslColor)
  }
});

