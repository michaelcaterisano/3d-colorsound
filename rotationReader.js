AFRAME.registerComponent("rotation-reader", {
  init: function() {
    this.osc = null;
    this.playing = false;
    this.firstTime = true;
    this.color = null;
    this.frequency = null;
    this.LABlightness = null;

    const toneSphere = document.querySelector("#tone-sphere");

    toneSphere.addEventListener("fusing", () => {
      if (!this.playing) {
        this.createSynth();
        this.startSynth();
      }
    });
  },

  createSynth: function() {
    // const env = new Tone.AmplitudeEnvelope({
    //   attack: 0.1,
    //   decay: 0.2,
    //   sustain: 1.0,
    //   release: 0.8
    // });
    this.osc = new Tone.OmniOscillator().toMaster();
  },

  startSynth: function() {
    this.osc.start();

    this.frequency = this.getFrequency();
    this.osc.frequency.value = this.frequency;

    this.playing = true;
  },

  log: function() {
    console.log(`COLOR: ${this.color} | FREQ: ${this.frequency} | LAB: ${this.LABlightness}`);
  },

  getFrequency: function() {
    const hsl = this.color;
    const lab = convertHSLtoLAB([hsl[0], hsl[1], hsl[2]]);
    this.LABlightness = lab[0]
    const frequency = this._scale(this.LABlightness, 30, 90, 200, 700)
    return frequency;
  },

  _scale: function(value, inMin, inMax, outMin, outMax) {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  },

  _getHue: function() {
    return Math.abs(this.el.object3D.position.x);
  },

  _getSaturation: function() {
    return Math.round(Math.abs(this.el.object3D.position.z) / 3);
  },
  _getLightness: function() {
    return Math.round(Math.abs(this.el.object3D.position.z + 50));
  },

  tick: function() {
    this.color = [this._getHue(), this._getSaturation(), 50]
    const hslString = `hsl(${this.color[0]}, ${this.color[1]}%, ${this.color[2]}%)`;
    this.frequency = this.getFrequency();

    document
      .querySelector("a-scene")
      .setAttribute("background", `color: ${hslString}`);

    const planes = document.querySelectorAll("a-plane");
    planes.forEach(plane => plane.setAttribute("color", hslString));

    const cylinders = document.querySelectorAll("a-cylinder");
    cylinders.forEach(cylinder => cylinder.setAttribute("color", hslString));

    if (this.playing) {
      this.osc.frequency.value = this.frequency;
    }
    
    this.log();
  }
});

// if over 100
/*
101 should be 99

100 - (101 % 100)


80 should be 80

100 - (100 % 80)

*/
