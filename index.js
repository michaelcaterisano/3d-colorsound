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
    
    function get
    
    document.querySelector('a-scene').setAttribute('background', `color: hsl(${Math.abs(position.x)}, ${Math.round(Math.abs(position.z))}%, ${Math.round(position.y) + 50}%)`)
  }
});

