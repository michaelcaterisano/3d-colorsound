AFRAME.registerComponent("rotation-reader", {
  init: function() {
    this.osc = null;
    this.playing = false;
    this.firstTime = true;
    this.color = {};
    this.hslString = "";
    this.frequency = null;
    this.LABlightness = null;
    this.ballsCreated = false;

    this.camera = document.querySelector("a-camera");

    const toneSphere = document.querySelector("#tone-sphere");

    toneSphere.addEventListener("fusing", () => {
      if (!this.playing) {
        this.createSynth();
        this.startSynth();
      }
    });
    
            this.createBalls();

  },

  createSynth: function() {
    const env = new Tone.AmplitudeEnvelope({
      attack: 0.1,
      decay: 0.2,
      sustain: 1.0,
      release: 0.8
    });
    this.osc = new Tone.OmniOscillator();
    this.osc2 = new Tone.OmniOscillator();
    this.noise = new Tone.Noise({ type: "brown" });
    this.crossFade = new Tone.CrossFade(this.getCrossFade());

    this.oscVolume = new Tone.Volume(-10);
    this.osc.chain(this.oscVolume);
    this.osc2.chain(this.oscVolume);

    this.noiseVolume = new Tone.Volume(-30);
    this.noise.chain(this.noiseVolume);

    this.oscVolume.connect(this.crossFade, 0, 0);
    this.noiseVolume.connect(this.crossFade, 0, 1);
    this.crossFade.toMaster();
  },

  startSynth: function() {
    this.osc.start();
    this.osc2.start();
    this.noise.start();

    this.frequency = this.getFrequency();
    this.osc.frequency.value = this.frequency;
    this.osc2.frequency.value = this.frequency * (2 / 3);

    this.playing = true;
  },

  log: function() {
    console.log(
      `COLOR: ${JSON.stringify(this.color)} | FREQ: ${this.frequency} | LAB: ${
        this.LABlightness
      } | CF: ${this.crossFade.fade.value} | LOC: ${JSON.stringify(
        this.el.object3D.position
      )}`
    );
  },

  createBalls: function() {
    for (let i = 0; i < 5000; i++) {
      const scene = document.querySelector("a-scene");
      const ball = document.createElement("a-sphere");
      const sign = Math.random() < 0.5 ? -1 : 1;
      const x = Math.floor(Math.random() * 740) - 360;
      const y = sign * Math.floor(Math.random() * 360);
      const z = Math.floor(Math.random() * 740) - 360;
      console.log([x,y,z])
      const position = `${x}, ${y}, ${z}`;
      ball.setAttribute("position", position);

      const ballColor = `hsl(${this._getHue(x)}, ${this._getSaturation(
        x,
        z
      )}%, ${this._getLightness()}%)`;
      

      ball.setAttribute("radius", 5);
      ball.setAttribute("color", ballColor);
      scene.appendChild(ball);
    }
  },

  getFrequency: function() {
    const { hue, saturation, lightness } = this.color;
    const lab = convertHSLtoLAB([hue, saturation, lightness]); // turn off lightness with int
    this.LABlightness = lab[0];
    const frequency = this._scale(this.LABlightness, 30, 90, 50, 400);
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

  _getHue: function(position) {
    return Math.abs(position);
  },

  _getSaturation: function(x, z) {
    const distanceFromCenter = this.distance(0, x, 0, z);

    const saturation = 100 - Math.round(Math.abs(distanceFromCenter) / 3.6);
    return saturation < 0 ? 0 : saturation;
  },
  _getLightness: function() {
    const lightness = Math.round(this.el.object3D.position.y + 50);
    //return lightness < 0 ? 0 : lightness;
    return 50;
  },

  distance: function(x1, x2, y1, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  },

  setScene: function(color) {
    const scene = document.querySelector("a-scene");
    const mainLight = document.querySelector("#mainLight");

    scene.setAttribute("background", `color: ${color};`);
    //mainLight.setAttribute("light", `type: ambient; color: ${color}; intensity: 1`)
  },

  tick: function() {
    // make color
    this.color = {
      hue: this._getHue(this.el.object3D.position.x),
      saturation: this._getSaturation(
        this.el.object3D.position.x,
        this.el.object3D.position.z
      ),
      lightness: this._getLightness()
    };
    const { hue, saturation, lightness } = this.color;
    
    // make color strings
    const rgb = convertHSLtoRGB([hue, saturation, lightness]);
    const rgbString = `rgb(${Math.round(rgb[0])}, ${Math.round(
      rgb[1]
    )}, ${Math.round(rgb[2])})`;
    this.hslString = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    
    // calculate frequency
    this.frequency = this.getFrequency();

    // color all planes
    const planes = document.querySelectorAll("a-plane");
    planes.forEach(plane => plane.setAttribute("color", this.hslString));

    //     const cylinders = document.querySelectorAll("a-cylinder");
    //     cylinders.forEach(cylinder => cylinder.setAttribute("color", hslString));

    if (this.playing) {
      this.osc.frequency.value = this.frequency;
      this.osc2.frequency.value = this.frequency * (2 / 3);
      this.crossFade.fade.value = this.getCrossFade();
      this.setScene(rgbString);
      this.camera.setAttribute(
        "wasd-controls",
        `acceleration:${Math.pow(this.frequency, 1.4)}; fly:true`
      );

      if (!this.ballsCreated) {
        this.ballsCreated = true;
      }

      //this.log();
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
