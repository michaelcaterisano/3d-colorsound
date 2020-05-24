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
      const x = Math.abs(position.x)
 
      return x > 360 ? 360 : x
    }
    
    function getSaturation(position) {
      const z = Math.round(Math.abs(100 - position.z))
      return z > 100 ? 100 : z
    }
    
    function getLightness(position) {
      const y = Math.round(Math.abs(position.y + 50))
      return y > 100 ? 100 : y
    }
    
    const hslColor = `hsl(${getHue(position)}, ${getSaturation(position)}%, ${getLightness(position)}%)`
    
    document.querySelector('a-scene').setAttribute('background', `color: ${hslColor}`)
    //document.querySelector('a-plane').setAttribute('color', hslColor)
  }
});

