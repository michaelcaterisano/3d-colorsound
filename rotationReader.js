

AFRAME.registerComponent("rotation-reader", {
  init: function() {

    this.osc = null;
    this.playing = false;
    this.firstTime = true;
    
    this.createSynth()

    const toneSphere = document.querySelector("#tone-sphere");
    toneSphere.addEventListener("fusing", () => {
      if (!this.playing) {
      this.createSynth();
      this.startSynth();
      }
     
    });
  },
  
  createSynth: function() {
    console.log("create synth")
    const env = new Tone.AmplitudeEnvelope({
      attack: 0.1,
      decay: 0.2,
      sustain: 1.0,
      release: 0.8
    });
    this.osc = new Tone.OmniOscillator().toMaster()
  },

  startSynth: function() {
    console.log("start")
    this.osc.start();
    
    const frequency = this.getFrequency();
    console.log(frequency)
    this.osc.frequency.value = frequency;
    // console.log(this.osc.frequency)

    this.playing = true;
    console.log("start");
  },

  togglePlaying: function() {
    if (!this.playing) {
      console.log("start");
      env.triggerAttack();
      this.playing = true;
    } else {
      //       env.triggerRelease()
      //       osc.stop()
      //       this.playing = false;
    }
  },

  updateSynth: function() {},

  getFrequency: function() {
    const hue = this._getHue();
    const saturation = this._getSaturation();
    const lightness = this._getLightness();
    const lab = convertHSLtoLAB([hue, saturation, lightness])
    const frequency = Math.pow(lab[0], 1.1)
    console.log("frequency " + frequency)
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
    //this.updateSynth()

    // `position` is a three.js Vector3.
    const position = this.el.object3D.position;

    // function getHueMod(position) {
    //   return Math.abs(position.x)
    // }

    //     function getSaturationMod(position) {
    //       return Math.round(Math.abs(position.z))
    //     }

    //     function getLightnessMod(position) {
    //       return Math.round(Math.abs(position.y + 50))
    //     }

    const hslColor = `hsl(${this._getHue()}, ${100}%, ${this._getLightness()}%)`;

    //console.log(hslColor)

    document
      .querySelector("a-scene")
      .setAttribute("background", `color: ${hslColor}`);

    const planes = document.querySelectorAll("a-plane");
    planes.forEach(plane => plane.setAttribute("color", hslColor));
    
    const cylinders = document.querySelectorAll("a-cylinder")
    cylinders.forEach(cylinder => cylinder.setAttribute("color", hslColor))
    
    if (this.playing) {
      this.osc.frequency.value = this.getFrequency();
    }
  },
  

});

// if over 100
/*
101 should be 99

100 - (101 % 100)


80 should be 80

100 - (100 % 80)

*/
