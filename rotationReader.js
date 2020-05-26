AFRAME.registerComponent("rotation-reader", {
  init: function() {
    this.osc = null;
    this.playing = false;
    this.firstTime = true;
    this.color = null;
    this.frequency = null;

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
    console.log(``);
  },

  getFrequency: function() {
    const hue = this._getHue();
    const saturation = this._getSaturation();
    const lightness = this._getLightness();
    const lab = convertHSLtoLAB([hue, saturation, lightness]);
    const frequency = Math.pow(lab[0], 1.1);
    console.log("frequency " + frequency);
    return frequency;
  },

  _scale: function(value, inMin, inMax, outMin, outMax) {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  },

  _getHue: function() {
    return Math.abs(this.el.object3D.position.x);
  },

  _getSaturation: function() {
    return Math.round(Math.abs(this.el.object3D.position.z));
  },
  _getLightness: function() {
    return Math.round(Math.abs(this.el.object3D.position.z + 50));
  },

  tick: function() {
    this.color = `hsl(${this._getHue()}, ${100}%, ${50}%)`;
    this.frequency = this.getFrequency();

    document
      .querySelector("a-scene")
      .setAttribute("background", `color: ${this.color}`);

    const planes = document.querySelectorAll("a-plane");
    planes.forEach(plane => plane.setAttribute("color", this.color));

    const cylinders = document.querySelectorAll("a-cylinder");
    cylinders.forEach(cylinder => cylinder.setAttribute("color", this.color));

    if (this.playing) {
      this.osc.frequency.value = this.frequency;
    }
  }
});

// if over 100
/*
101 should be 99

100 - (101 % 100)


80 should be 80

100 - (100 % 80)

*/
