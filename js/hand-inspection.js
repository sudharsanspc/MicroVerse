/* MicroVerse VR: pick up and inspect microorganisms with the VR controllers.
   Aim a controller ray at a model, hold GRIP to pick it up, and release GRIP to return it. */
(function () {
  if (!window.AFRAME) return;

  AFRAME.registerComponent("microbe-hand-inspector", {
    init: function () {
      this.held = null;
      this.onGripDown = this.pickUp.bind(this);
      this.onGripUp = this.putBack.bind(this);
      this.onTriggerDown = this.pickUp.bind(this);
      this.onTriggerUp = this.putBack.bind(this);
      this.el.addEventListener("gripdown", this.onGripDown);
      this.el.addEventListener("gripup", this.onGripUp);
      // Some controllers expose the trigger rather than a grip button.
      this.el.addEventListener("triggerdown", this.onTriggerDown);
      this.el.addEventListener("triggerup", this.onTriggerUp);
    },

    findHolder: function () {
      var raycaster = this.el.components.raycaster;
      var hit = raycaster && raycaster.intersectedEls && raycaster.intersectedEls[0];
      while (hit && hit !== document) {
        if (hit.classList && hit.classList.contains("microbe-holder")) return hit;
        hit = hit.parentElement;
      }
      return null;
    },

    pickUp: function () {
      if (this.held) return;
      var holder = this.findHolder();
      if (!holder) return;

      var model = holder.querySelector(".microbe-model");
      this.held = {
        holder: holder,
        parent: holder.parentElement,
        position: holder.getAttribute("position"),
        rotation: holder.getAttribute("rotation"),
        scale: holder.getAttribute("scale"),
        modelAnimation: model && model.getAttribute("animation")
      };

      if (model) model.removeAttribute("animation");
      this.el.object3D.attach(holder.object3D);
      holder.setAttribute("position", "0 0 -0.28");
      holder.setAttribute("rotation", "0 0 0");
      holder.setAttribute("scale", "0.22 0.22 0.22");
      holder.setAttribute("data-held", "true");
      document.dispatchEvent(new CustomEvent("microbe-picked-up"));
    },

    putBack: function () {
      if (!this.held) return;
      var item = this.held;
      var holder = item.holder;
      if (item.parent) item.parent.object3D.attach(holder.object3D);
      holder.setAttribute("position", item.position || "0 1.5 -4");
      holder.setAttribute("rotation", item.rotation || "0 0 0");
      holder.setAttribute("scale", item.scale || "1 1 1");
      holder.removeAttribute("data-held");

      var model = holder.querySelector(".microbe-model");
      if (model && item.modelAnimation) model.setAttribute("animation", item.modelAnimation);
      this.held = null;
      document.dispatchEvent(new CustomEvent("microbe-put-back"));
    },

    remove: function () {
      this.putBack();
      this.el.removeEventListener("gripdown", this.onGripDown);
      this.el.removeEventListener("gripup", this.onGripUp);
      this.el.removeEventListener("triggerdown", this.onTriggerDown);
      this.el.removeEventListener("triggerup", this.onTriggerUp);
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    ["hand-left", "hand-right"].forEach(function (id) {
      var hand = document.getElementById(id);
      if (hand) hand.setAttribute("microbe-hand-inspector", "");
    });
  });
})();
