AFRAME.registerComponent("rotation-reader", {
  init: function() {
    this.osc = null;
    this.playing = false;
    this.firstTime = true;
    this.color = {};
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
    this.osc = new Tone.OmniOscillator();
    this.noise = new Tone.Noise({ type: "brown" });
    this.crossFade = new Tone.CrossFade(this.getCrossFade());

    this.oscVolume = new Tone.Volume(-10);
    this.osc.chain(this.oscVolume);

    this.noiseVolume = new Tone.Volume(-10);
    this.noise.chain(this.noiseVolume);

    this.oscVolume.connect(this.crossFade, 0, 0);
    this.noiseVolume.connect(this.crossFade, 0, 1);
    this.crossFade.toMaster();
  },

  startSynth: function() {
    this.osc.start();
    this.noise.start();

    this.frequency = this.getFrequency();
    this.osc.frequency.value = this.frequency;

    this.playing = true;
  },

  log: function() {
    console.log(
      `COLOR: ${JSON.stringify(this.color)} | FREQ: ${this.frequency} | LAB: ${
        this.LABlightness
      } | CF: ${this.crossFade.fade.value}`
    );
  },

  getFrequency: function() {
    const { hue, saturation, lightness } = this.color;
    const lab = convertHSLtoLAB([hue, saturation, lightness]);
    this.LABlightness = lab[0];
    const frequency = this._scale(this.LABlightness, 30, 90, 200, 700);
    return frequency;
  },

  getCrossFade: function() {
    const { saturation } = this.color;
    const crossFadeValue = 1 - this._scale(saturation, 0, 100, 0, 1);
    return crossFadeValue;
  },

  _scale: function(value, inMin, inMax, outMin, outMax) {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  },

  _getHue: function() {
    return Math.abs(this.el.object3D.position.x);
  },

  _getSaturation: function() {
    const saturation =
      100 - Math.round(Math.abs(this.el.object3D.position.z) / 3);
    return saturation < 0 ? 0 : saturation;
  },
  _getLightness: function() {
    return Math.round(Math.abs(this.el.object3D.position.z + 50));
  },

  setScene: function(color) {
    const scene = document.querySelector("a-scene");
    console.log(color);

    const testColor = "rgb(50, 100, 100)";

    scene.setAttribute(
      "environment",
      `skyType: gradient; skyColor: ${color};`
    );
    console.log(scene)
  },

  tick: function() {
    this.color = {
      hue: this._getHue(),
      saturation: this._getSaturation(),
      lightness: 50
    };
    const { hue, saturation, lightness } = this.color;
    const rgb = convertHSLtoRGB([hue, saturation, lightness]);
    const rgbString = `rgb(${Math.round(rgb[0])}, ${Math.round(
      rgb[1]
    )}, ${Math.round(rgb[2])})`;
    const hslString = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    this.frequency = this.getFrequency();

    const planes = document.querySelectorAll("a-plane");
    planes.forEach(plane => plane.setAttribute("color", hslString));

    //     const cylinders = document.querySelectorAll("a-cylinder");
    //     cylinders.forEach(cylinder => cylinder.setAttribute("color", hslString));

    if (this.playing) {
      this.osc.frequency.value = this.frequency;
      this.crossFade.fade.value = this.getCrossFade();
      this.setScene(rgbString);

      this.log();
      console.log(rgbString);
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
