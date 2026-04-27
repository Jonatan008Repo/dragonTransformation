//* Autor: Jonatan Vergara Escobar
$(function () {
    var PALETTE = {
        bgDark: '#0D0D1A', bgGrid: '#111122', bgPanel: '#1A1A2E',
        dragonBody: '#2ECC71', dragonScale: '#27AE60', dragonHead: '#F39C12',
        dragonEye: '#E74C3C', dragonWing: '#8E44AD',
        egg: ['#F1C40F', '#E67E22', '#E74C3C', '#9B59B6', '#3498DB'],
        eggShine: '#FFFFFF',
        uiText: '#ECF0F1', uiAccent: '#F39C12', uiBorder: '#2C3E50',
        pixelGlow: '#F39C12', scoreText: '#FFD700'
    };

    function px(ctx, color, x, y, w, h) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    function toHex2(value) {
        var hex = value.toString(16);
        return hex.length < 2 ? '0' + hex : hex;
    }

    function adjustBrightness(hex, amount) {
        var r = Math.max(0, Math.min(255, parseInt(hex.slice(1, 3), 16) + amount));
        var g = Math.max(0, Math.min(255, parseInt(hex.slice(3, 5), 16) + amount));
        var b = Math.max(0, Math.min(255, parseInt(hex.slice(5, 7), 16) + amount));
        return '#' + toHex2(r) + toHex2(g) + toHex2(b);
    }

    function drawPixelDragon(ctx, cx, cy, rotation, flipX, flipY, isGhost) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotation * Math.PI / 180);
        ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
        if (isGhost) { ctx.globalAlpha = 0.45; }
        var ox = -15, oy = -15;
        // Cuerpo principal (verde)
        px(ctx, PALETTE.dragonBody, ox + 10, oy + 4, 10, 22);
        // Escamas alternadas
        for (var sy = 0; sy < 4; sy++) {
            px(ctx, PALETTE.dragonScale, ox + 11, oy + 5 + sy * 6, 2, 2);
            px(ctx, PALETTE.dragonScale, ox + 16, oy + 8 + sy * 6, 2, 2);
        }
        // Bordes del cuerpo
        px(ctx, PALETTE.dragonScale, ox + 10, oy + 4, 1, 22);
        px(ctx, PALETTE.dragonScale, ox + 19, oy + 4, 1, 22);
        // Cola
        px(ctx, PALETTE.dragonBody, ox + 11, oy + 26, 8, 2);
        px(ctx, PALETTE.dragonBody, ox + 12, oy + 28, 6, 2);
        px(ctx, PALETTE.dragonBody, ox + 13, oy + 29, 4, 1);
        // Ala (morada)
        px(ctx, PALETTE.dragonWing, ox + 4,  oy + 8,  6, 2);
        px(ctx, PALETTE.dragonWing, ox + 2,  oy + 10, 8, 2);
        px(ctx, PALETTE.dragonWing, ox + 4,  oy + 12, 6, 2);
        px(ctx, PALETTE.dragonWing, ox + 5,  oy + 14, 5, 2);
        px(ctx, PALETTE.dragonWing, ox + 7,  oy + 16, 3, 2);
        px(ctx, PALETTE.dragonWing, ox + 10, oy + 8,  2, 10);
        // Cabeza (dorada)
        px(ctx, PALETTE.dragonHead, ox + 9,  oy,      12, 7);
        // Picos
        px(ctx, PALETTE.dragonHead, ox + 9,  oy - 2,  2, 2);
        px(ctx, PALETTE.dragonHead, ox + 13, oy - 3,  2, 3);
        px(ctx, PALETTE.dragonHead, ox + 17, oy - 2,  2, 2);
        // Hocico
        px(ctx, PALETTE.dragonHead, ox + 18, oy + 2,  4, 3);
        px(ctx, PALETTE.dragonScale, ox + 21, oy + 3, 1, 1);
        // Ojo (rojo + brillo blanco)
        px(ctx, PALETTE.dragonEye,  ox + 19, oy + 1,  3, 3);
        px(ctx, PALETTE.eggShine,   ox + 19, oy + 1,  1, 1);
        // Conector cuello
        px(ctx, PALETTE.dragonBody, ox + 10, oy + 4,  10, 3);
        px(ctx, PALETTE.dragonHead, ox + 11, oy + 5,  8, 2);
        ctx.restore();
    }

    function drawPixelEgg(ctx, cx, cy, eggIndex, blink) {
        if (blink && (Date.now() % 600) < 300) { return; }
        ctx.save();
        ctx.translate(cx, cy);
        var mainColor = PALETTE.egg[eggIndex % 5];
        var ox = -15, oy = -15;
        // Silueta sombra
        px(ctx, '#000000', ox + 10, oy + 4,  10, 2);
        px(ctx, '#000000', ox + 7,  oy + 6,  16, 16);
        px(ctx, '#000000', ox + 10, oy + 22, 10, 2);
        // Cuerpo del huevo
        px(ctx, mainColor, ox + 10, oy + 4,  10, 2);
        px(ctx, mainColor, ox + 8,  oy + 6,  14, 16);
        px(ctx, mainColor, ox + 10, oy + 22, 10, 2);
        // Sombra interior (esquina inferior derecha)
        var shadow = adjustBrightness(mainColor, -40);
        px(ctx, shadow, ox + 18, oy + 16, 4, 6);
        px(ctx, shadow, ox + 14, oy + 20, 8, 4);
        // Brillo (esquina superior izquierda)
        px(ctx, PALETTE.eggShine, ox + 10, oy + 7, 4, 2);
        px(ctx, PALETTE.eggShine, ox + 9,  oy + 9, 3, 2);
        ctx.restore();
    }

    function drawPixelCacao(ctx, cx, cy) {
        ctx.save();
        ctx.translate(cx, cy);
        var ox = -15, oy = -15;
        px(ctx, '#5D3A1A', ox + 6,  oy + 6,  18, 18);
        px(ctx, '#7B4F2E', ox + 7,  oy + 7,  16, 16);
        // Segmentos de la tableta
        px(ctx, '#5D3A1A', ox + 13, oy + 7,  1, 16);
        px(ctx, '#5D3A1A', ox + 7,  oy + 13, 16, 1);
        // Brillo
        px(ctx, '#A0622B', ox + 8, oy + 8, 4, 2);
        ctx.restore();
    }

    // ---- ANIMATION STATE ----
    // Posiciones de estrellas (deterministas, sin Math.random al inicio)
    var STARS = (function () {
        var s = [], seed = 1234567;
        function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
        for (var i = 0; i < 50; i++) {
            s.push({ x: Math.floor(rnd() * 590) + 5, y: Math.floor(rnd() * 590) + 5,
                     period: 600 + Math.floor(rnd() * 1400), offset: Math.floor(rnd() * 2000) });
        }
        return s;
    })();

    // Nubes que se desplazan lentamente
    var CLOUDS = [
        { x: 80,  y: 45, w: 36, h: 10 },
        { x: 260, y: 72, w: 24, h: 8  },
        { x: 480, y: 28, w: 30, h: 10 },
        { x: 360, y: 90, w: 20, h: 8  }
    ];
    var cloudDrift = 0;

    // Sistema de partículas
    var particles = [];
    function spawnParticles(cx, cy) {
        var colors = ['#F1C40F', '#F39C12', '#FFFFFF', '#E74C3C', '#2ECC71'];
        for (var pi = 0; pi < 12; pi++) {
            var angle = Math.PI * 2 * pi / 12 + (Math.random() - 0.5) * 0.5;
            var speed = 1.5 + Math.random() * 2.5;
            particles.push({ x: cx, y: cy,
                vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
                life: 1.0, decay: 0.03 + Math.random() * 0.02,
                size: 2 + Math.floor(Math.random() * 3),
                color: colors[Math.floor(Math.random() * colors.length)] });
        }
    }
    function drawParticlesOnCtx(ctx) {
        particles = particles.filter(function (p) {
            p.x += p.vx; p.y += p.vy; p.life -= p.decay;
            if (p.life <= 0) return false;
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.fillRect(Math.round(p.x) - Math.floor(p.size / 2),
                         Math.round(p.y) - Math.floor(p.size / 2), p.size, p.size);
            ctx.globalAlpha = 1;
            return true;
        });
    }
    function drawStarsOnCtx(ctx) {
        var now = Date.now();
        STARS.forEach(function (s) {
            var alpha = ((now + s.offset) % s.period) < s.period / 2 ? 0.85 : 0.15;
            ctx.fillStyle = 'rgba(255,255,255,' + alpha + ')';
            ctx.fillRect(s.x, s.y, 2, 2);
        });
    }

    // Flash rojo en game over
    var flashAlpha = 0;
    function flashGameOver() { flashAlpha = 0.75; }

    incremn = incremn2 = 30;
    pos = 0;
    pos2 = 600;
    isSombra = false;
    isComer = false;
    puntos = 0;
    velocidad = 400;
    var huevitosPOS = [];
    var posColax, posColay;
    var angulos = [0, 90, 180, 270];
    var espejo = [0.1, -0.1];
    var xpS, ypS, aNGs, espxS, espyS;
    var chpx, chpy;
    var intervalId = null;
    $('#lienzo1').draw({
        layer: true,
        name: 'gridBackground',
        fn: function (ctx) {
            ctx.fillStyle = '#0D0D1A';
            ctx.fillRect(0, 0, 600, 600);
            ctx.strokeStyle = '#111122';
            ctx.globalAlpha = 0.5;
            ctx.lineWidth = 0.5;
            var gx, gy;
            for (gx = 0; gx <= 600; gx += 30) {
                ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 600); ctx.stroke();
            }
            for (gy = 0; gy <= 600; gy += 30) {
                ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(600, gy); ctx.stroke();
            }
            ctx.globalAlpha = 1.0;
            ctx.strokeStyle = '#F39C12';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.6;
            [[2, 2], [562, 2], [2, 562], [562, 562]].forEach(function (c) {
                ctx.strokeRect(c[0], c[1], 36, 36);
            });
            ctx.globalAlpha = 1.0;
            // Nubes que derivan lentamente hacia la izquierda
            cloudDrift = (cloudDrift + 0.08) % 600;
            CLOUDS.forEach(function (c) {
                var cx = (c.x - cloudDrift + 600) % 600;
                ctx.fillStyle = 'rgba(255,255,255,0.06)';
                ctx.fillRect(cx, c.y, c.w, Math.ceil(c.h / 2));
                ctx.fillStyle = 'rgba(255,255,255,0.04)';
                ctx.fillRect(cx - 4, c.y + Math.ceil(c.h / 2) - 1, c.w + 8, Math.ceil(c.h / 2));
            });
        }
    });
    posOriginesX = 300;
    posOriginesY = 300;
    rotateOrigines = 0;
    scalX = 0.1;
    scalY = 0.1;
    pasoA = 30;
    sizeC = 600;
    limite = sizeC - pasoA;
    $('#btnInicio').click(function () { $('.intro').hide(); });
    $('#lienzo1').draw({
        layer: true,
        name: 'dragon',
        fn: function (ctx) {
            drawPixelDragon(ctx, posOriginesX, posOriginesY, rotateOrigines, scalX < 0, scalY < 0, false);
        }
    });

    // ---- OVERLAY CANVAS: estrellas + partículas + flash ----
    var overlayCanvas = document.getElementById('overlay-canvas');
    var overlayCtx = overlayCanvas ? overlayCanvas.getContext('2d') : null;
    if (overlayCtx) {
        (function animateOverlay() {
            requestAnimationFrame(animateOverlay);
            overlayCtx.clearRect(0, 0, 600, 600);
            drawStarsOnCtx(overlayCtx);
            drawParticlesOnCtx(overlayCtx);
            if (flashAlpha > 0) {
                overlayCtx.fillStyle = 'rgba(231,76,60,' + flashAlpha.toFixed(2) + ')';
                overlayCtx.fillRect(0, 0, 600, 600);
                flashAlpha = Math.max(0, flashAlpha - 0.035);
            }
        })();
    }

    // ---- HISTORIAL RPG ----
    function updateHistCounter() {
        var el = document.getElementById('hist-counter');
        if (el) el.textContent = '[★ ' + document.querySelectorAll('.hist-entry').length + ']';
    }
    function addHistEntry(icon, label) {
        var fullText = icon + ' ' + label;
        var el = document.createElement('span');
        el.className = 'hist-entry hist-latest';
        var prev = document.querySelector('.hist-latest');
        if (prev) prev.className = 'hist-entry';
        $('.historia').prepend(el);
        var i = 0;
        (function type() {
            if (i <= fullText.length) {
                el.textContent = fullText.substring(0, i);
                i++;
                if (i <= fullText.length) setTimeout(type, 30);
            }
        })();
        updateHistCounter();
    }

    if (typeof (Storage) !== "undefined") {
        if (localStorage.getItem("lastRecord") === null) {
            localStorage.setItem("lastRecord", 0);
        }
        else {
            //console.log(localStorage.getItem("lastRecord"));
        }
    } else {
        //console.log("error lastRecord");
    }
    $("#mover").click(function () {
        moverFrente();
        checkPosDragon();
        //console.log("x: " + posOriginesX + ", y: " + posOriginesY);
        if ((posOriginesX < pasoA || posOriginesX > limite) || (posOriginesY < pasoA || posOriginesY > limite)) {
            //console.log("ya te salsite x: " + posOriginesX + ", y: " + posOriginesY);
            posOriginesX = 300;
            posOriginesY = 300;
        }
        else {
            $('#lienzo1').removeLayer('dragon').drawLayers();
            console.log("estas dentro");
            insert(posOriginesX, posOriginesY, rotateOrigines, scalX, scalY, 'dragon');
        }
        addHistEntry('▶', 'FRENTE');
    });
    $("#rotar").click(function () {
        $('#lienzo1').removeLayer('dragon').drawLayers();
        rotateOrigines = rotateOrigines + 90;
        console.log(rotateOrigines);
        if (rotateOrigines === 360) {
            rotateOrigines = 0;
        }
        else if (rotateOrigines === 90 || rotateOrigines === -270) {
            rotateOrigines = 90;
        }
        else if (rotateOrigines === 180 || rotateOrigines === -180) {
            rotateOrigines = 180;
        }
        else if (rotateOrigines === -90 || rotateOrigines === 270) {
            rotateOrigines = 270;
        }
        console.log("rotateOrigines: " + rotateOrigines);
        insert(posOriginesX, posOriginesY, rotateOrigines, scalX, scalY, 'dragon');
        checkPosDragon();
        addHistEntry('↻', 'DER');
    });
    $("#rotar2").click(function () {
        $('#lienzo1').removeLayer('dragon').drawLayers();
        rotateOrigines = rotateOrigines - 90;
        console.log(rotateOrigines);
        if (rotateOrigines === -360) {
            rotateOrigines = 0;
        }
        else if (rotateOrigines === 90 || rotateOrigines === -270) {
            rotateOrigines = 90;
        }
        else if (rotateOrigines === 180 || rotateOrigines === -180) {
            rotateOrigines = 180;
        }
        else if (rotateOrigines === -90 || rotateOrigines === 270) {
            rotateOrigines = 270;
        }
        console.log("rotateOrigines: " + rotateOrigines);
        insert(posOriginesX, posOriginesY, rotateOrigines, scalX, scalY, 'dragon');
        checkPosDragon();
        addHistEntry('↺', 'IZQ');
    });
    $("#reflejo").click(function () {
        $('#lienzo1').removeLayer('dragon').drawLayers();
        scalY = scalY * -1;
        //console.log(scalY);
        insert(posOriginesX, posOriginesY, rotateOrigines, scalX, scalY, 'dragon');
        checkPosDragon();
        addHistEntry('↕', 'REFL.V');
    });
    $("#reflejo2").click(function () {
        $('#lienzo1').removeLayer('dragon').drawLayers();
        scalX = scalX * -1;
        //console.log(scalX);
        insert(posOriginesX, posOriginesY, rotateOrigines, scalX, scalY, 'dragon');
        checkPosDragon();
        addHistEntry('↔', 'REFL.H');
    });
    $("#explor").click(function () {
        recPlay();
        $("#reflejo").on("click");
        $("#mover").on("click");
        $("#reflejo2").on("click");
        $('#lienzo1').removeLayer('dragon').drawLayers();
        posOriginesX = 300;
        posOriginesY = 300;
        rotateOrigines = 0;
        scalX = 0.1;
        scalY = 0.1;
        insert(posOriginesX, posOriginesX, rotateOrigines, scalX, scalY, 'dragon');
    });
    $("#sombra").click(function () {
        posOriginesX = 300;
        posOriginesY = 300;
        rotateOrigines = 0;
        scalX = 0.1;
        scalY = 0.1;
        $('#lienzo1').removeLayer('dragon').drawLayers();
        recPlay();
        isSombra = true;
        insert(posOriginesX, posOriginesX, rotateOrigines, scalX, scalY, 'dragon');
        //console.log("sombra");
        $("#reflejo").slideUp("slow").removeClass('opa');
        $("#reflejo2").slideUp("slow").removeClass('opa');
        sombraS();
    });
    function sombraS() {
        $('#lienzo1').removeLayer('dragonS').drawLayers();
        xpS = Math.floor((Math.random() * limite) + pasoA);
        mXpS = xpS % pasoA;
        xpS = xpS - mXpS;
        ypS = Math.floor((Math.random() * limite) + pasoA);
        mYpS = ypS % pasoA;
        ypS = ypS - mYpS;
        anguloR = Math.floor(Math.random() * angulos.length);
        aNGs = angulos[anguloR];
        //espx = Math.floor(Math.random() * espejo.length);
        espxS = 0.1;
        //espy = Math.floor(Math.random() * espejo.length);
        espyS = 0.1;
        insert(xpS, ypS, aNGs, espxS, espyS, 'dragonS');
        console.log("xpS:" + xpS + " ypS:" + ypS);
        console.log("anguloR:" + anguloR + " el angulo es:" + angulos[anguloR]);
        console.log("espx: " + espxS + " espy:" + espyS);
    }
    $('#logro').click(function () {
        Swal.fire('Tu r&#233;cord es de: ' + localStorage.getItem("lastRecord") + ' puntos');
    });
    $("#comer").click(function () {
        intervalId = null;
        isComer = true;
        $('#lienzo1').removeLayer('cacao').drawLayers();
        $('#lienzo1').removeLayer('dragonS').drawLayers();
        vivo = true;
        posOriginesX = 300;
        $(".historia").empty();
        posOriginesY = 300;
        cadenar = '';
        insert(posOriginesX, posOriginesX, 0, 0.1, 0.1, 'dragon');
        ponerFruta();
        $("#reflejo").slideUp("slow").addClass('opa');
        $("#mover").slideUp("slow").addClass('opa');
        $("#reflejo2").slideUp("slow").addClass('opa');
        Swal.fire({
            title: 'El juego empieza en 3',
            showConfirmButton: false,
            timer: 1000
        }).then(function () {
            Swal.fire({
                title: 'El juego empieza en 2',
                showConfirmButton: false,
                timer: 1000
            }).then(function () {
                Swal.fire({
                    title: 'El juego empieza en 1',
                    showConfirmButton: false,
                    timer: 1000
                }).then(function () {
                    intervalId = setInterval(function () {
                        //console.log(huevitosPOS);
                        //console.log("insert dragon antes " + posOriginesX + " <-> " + posOriginesY);
                        resPosX = posOriginesX;
                        resPosY = posOriginesY;
                        var resPosX2, resPosY2;
                        for (i = 0; i < huevitosPOS.length; i++) {
                            //console.log("i: " + i);
                            resPosX2 = resPosX;
                            resPosY2 = resPosY;
                            inserMovetHuevo(resPosX, resPosY, i);
                            resPosX = huevitosPOS[i][0];
                            resPosY = huevitosPOS[i][1];
                            huevitosPOS[i][0] = resPosX2;
                            huevitosPOS[i][1] = resPosY2;
                        }
                        moverFrente();
                        for (i = 0; i < huevitosPOS.length; i++) {
                            if ((posOriginesX === huevitosPOS[i][0]) && (posOriginesY === huevitosPOS[i][1])) {
                                vivo = false;
                                clearInterval(intervalId);
                                //if (typeof (Storage) !== "undefined") {
                                if (localStorage.getItem("lastRecord") < (huevitosPOS.length * 100)) {
                                    localStorage.lastRecord = huevitosPOS.length * 100;
                                    cadenar = "Nuevo r&#233;cord, sumaste " + localStorage.lastRecord + " puntos";
                                }
                                else {
                                    cadenar = "No superaste tu puntaje anterior de " + localStorage.lastRecord + " puntos, solo sumaste " + (huevitosPOS.length * 100) + " puntos";
                                }
                                //}
                                //else {
                                //    cadenar = "Sumaste " + (huevitosPOS.length * 100) + " puntos";
                                //}
                                flashGameOver();
                                swal.fire({
                                    title: "Perdiste",
                                    type: "error",
                                    text: '' + cadenar
                                }).then(function () {
                                    //console.log("Perdiste");
                                    location.reload();
                                });
                            }
                        }
                        if ((posOriginesX < pasoA || posOriginesX > limite) || (posOriginesY < pasoA || posOriginesY > limite)) {
                            vivo = false;
                            clearInterval(intervalId);
                            if (localStorage.getItem("lastRecord") < (huevitosPOS.length * 100)) {
                                localStorage.lastRecord = huevitosPOS.length * 100;
                                cadenar = "Nuevo r&#233;cord, sumaste " + localStorage.lastRecord + " puntos";
                            }
                            else {
                                cadenar = "No superaste tu puntaje anterior de " + localStorage.lastRecord + " puntos, solo sumaste " + (huevitosPOS.length * 100) + " puntos";
                            }
                            flashGameOver();
                            swal.fire({
                                title: "Perdiste",
                                type: "error",
                                text: '' + cadenar
                            }).then(function () {
                                //console.log("Perdiste");
                                location.reload();
                            });
                        }
                        else {
                            vivo = true;
                            if ((posOriginesX === chpx) && (posOriginesY === chpy)) {
                                puntos++;
                                //console.log("puntos: " + puntos);
                                huevitosPOS.push([posOriginesX, posOriginesY]);
                                spawnParticles(posOriginesX, posOriginesY);
                                ponerFruta();
                            }
                            $('#lienzo1').removeLayer('dragon').drawLayers();
                            //console.log("insert dragon " + posOriginesX + " <-> " + posOriginesY);
                            insert(posOriginesX, posOriginesY, rotateOrigines, scalX, scalY, 'dragon');
                        }
                    }, velocidad);
                });
            });
        });
    });
    function recPlay() {
        $(".historia").empty();
        $("#reflejo").slideDown("slow").removeClass('opa');
        $("#mover").slideDown("slow").removeClass('opa');
        $("#reflejo2").slideDown("slow").removeClass('opa');
        $('#lienzo1').removeLayer('dragonS').drawLayers();
        //console.log('recPlay');
        if (isComer) {
            //console.log('recPlay 12');
            //$('#lienzo1').removeLayer('dragonS').drawLayers();
            $('#lienzo1').removeLayer('cacao').drawLayers();
            for (i = 0; i < huevitosPOS.length; i++) {
                $('#lienzo1').removeLayer('huevo' + i).drawLayers();
                ////huevitosPOS.pop();
                //console.log(huevitosPOS[i]);
                //console.log('huevo' + i);
            }
            isComer = false;
            clearInterval(intervalId);
        }
        huevitosPOS.length = 0;
    };
    function insert(posx, posy, rotA, scx, scy, strImg) {
        if (strImg === 'dragon' || strImg === 'dragonS') {
            var isGhost = (strImg === 'dragonS');
            $('#lienzo1').draw({
                layer: true,
                name: "" + strImg,
                fn: (function (px2, py2, rot, fx, fy, ghost) {
                    return function (ctx) {
                        drawPixelDragon(ctx, px2, py2, rot, fx < 0, fy < 0, ghost);
                    };
                })(posx, posy, rotA, scx, scy, isGhost)
            });
        } else if (strImg === 'cacao') {
            $('#lienzo1').draw({
                layer: true,
                name: 'cacao',
                fn: (function (cx, cy) {
                    return function (ctx) { drawPixelCacao(ctx, cx, cy); };
                })(posx, posy)
            });
        } else {
            $('#lienzo1').drawImage({
                layer: true,
                source: 'images/' + strImg + '.png',
                name: "" + strImg,
                x: posx, y: posy,
                rotate: rotA,
                scaleX: scx,
                scaleY: scy
            });
        }
    };
    function inserMovetHuevo(posxh, posyh, num) {
        $('#lienzo1').removeLayer('huevo' + num).drawLayers();
        var eggIdx = num % 5;
        var isNewest = (num === huevitosPOS.length - 1);
        $('#lienzo1').draw({
            layer: true,
            name: "huevo" + num,
            fn: (function (ex, ey, eidx, blink) {
                return function (ctx) { drawPixelEgg(ctx, ex, ey, eidx, blink); };
            })(posxh, posyh, eggIdx, isNewest)
        });
    };
    function checkPosDragon() {
        console.log(posOriginesX + " <-> " + xpS);
        console.log(posOriginesY + " <-> " + ypS);
        console.log(rotateOrigines + " <-> " + aNGs);
        console.log(scalX + " <-> " + espxS);
        console.log(scalY + " <-> " + espyS);
        if ((posOriginesX === xpS) && (posOriginesY === ypS) && (rotateOrigines === aNGs) && (scalX === espxS) && (scalY === espyS)) {
            console.log("Muy bien");
            swal.fire({
                title: "Respuesta correcta.",
                type: "success"
            }, function () {
                swal.close();
            });
            //location.reload();
            sombraS();
            //$('#lienzo1').removeLayer('dragonS').drawLayers();
        }
        else {
            //console.log("No coincide ");
        }
        //xpS, ypS, aNGs, espxS, espyS;
    };
    function ponerFruta() {
        //console.log("ponerFruta");
        i = huevitosPOS.length;
        posfrutaVSHuevo = 0;
        $('#lienzo1').removeLayer('cacao').drawLayers();
        do {
            chpx = Math.floor((Math.random() * limite) + pasoA);
            chposx = chpx % pasoA;
            chpx = chpx - chposx;
            chpy = Math.floor((Math.random() * limite) + pasoA);
            chposy = chpy % pasoA;
            chpy = chpy - chposy;
            //console.log("posfrutaVSHuevo: " + posfrutaVSHuevo);
            posfrutaVSHuevo = 0;
            for (i = 0; i < huevitosPOS.length; i++) {
                if ((huevitosPOS[i][0] === chpx) && (huevitosPOS[i][1] === chpy)) {
                    posfrutaVSHuevo++;
                }
            }
            //console.log("posfrutaVSHuevo despues: " + posfrutaVSHuevo);
        }
        while (posfrutaVSHuevo > 0);
        insert(chpx, chpy, 0, 0.05, 0.05, 'cacao');
    };
    function moverFrente() {
        //console.log("moverFrente");
        if (scalX > 0) {
            if (rotateOrigines === 0) { posOriginesX = posOriginesX + pasoA; }
            else if (rotateOrigines === 90) { posOriginesY = posOriginesY + pasoA; }
            else if (rotateOrigines === 180) { posOriginesX = posOriginesX - pasoA; }
            else if (rotateOrigines === 270) { posOriginesY = posOriginesY - pasoA; }
            else if (rotateOrigines === -90) { posOriginesY = posOriginesY - pasoA; }
            else if (rotateOrigines === -180) { posOriginesX = posOriginesX - pasoA; }
            else if (rotateOrigines === -270) { posOriginesY = posOriginesY + pasoA; }
        }
        else if (scalX < 0) {
            if (rotateOrigines === 0) { posOriginesX = posOriginesX - pasoA; }
            else if (rotateOrigines === 90) { posOriginesY = posOriginesY - pasoA; }
            else if (rotateOrigines === 180) { posOriginesX = posOriginesX + pasoA; }
            else if (rotateOrigines === 270) { posOriginesY = posOriginesY + pasoA; }
            else if (rotateOrigines === -90) { posOriginesY = posOriginesY + pasoA; }
            else if (rotateOrigines === -180) { posOriginesX = posOriginesX + pasoA; }
            else if (rotateOrigines === -270) { posOriginesY = posOriginesY - pasoA; }
        }
    }
});