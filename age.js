const narozeni = new Date(2005, 8, 24);

      function vypocitejVek() {
        const dnes = new Date();
        let vek = dnes.getFullYear() - narozeni.getFullYear();
        let vek2 = dnes.getFullYear() - narozeni.getFullYear();

        const mesicRozdil = dnes.getMonth() - narozeni.getMonth();
        const denRozdil = dnes.getDate() - narozeni.getDate();

        if (mesicRozdil < 0 || (mesicRozdil === 0 && denRozdil < 0)) {
          vek--;
          vek2--;
        }

        return vek;
        return vek2;
      }

      document.getElementById("vek").textContent = vypocitejVek();
      document.getElementById("vek2").textContent = vypocitejVek();