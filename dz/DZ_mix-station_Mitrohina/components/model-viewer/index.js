import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// 3D-просмотр модели (.glb) на странице релиза.
// Сцена, камера и рендерер создаются один раз, модель вращается сама,
// а мышью её можно покрутить (OrbitControls) и приблизить колёсиком.
export class ModelViewerComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return (
            `
                <div class="model-box" id="model-box">
                    <canvas id="model-canvas"></canvas>
                    <p class="model-hint" id="model-hint">Загрузка 3D-модели...</p>
                </div>
            `
        );
    }

    render(modelPath) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.canvas = document.getElementById('model-canvas');
        this.box = document.getElementById('model-box');
        this.hint = document.getElementById('model-hint');

        this.initScene();
        this.loadModel(modelPath);
        this.animate();
    }

    initScene() {
        const width = this.box.clientWidth || 400;
        const height = this.box.clientHeight || 300;

        this.scene = new THREE.Scene();

        this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        this.camera.position.set(0, 1.7, 2.8);

        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(width, height, false);

        // Свет: общий, небесный и направленный, чтобы был виден блеск пластинки
        this.scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        this.scene.add(new THREE.HemisphereLight(0xffffff, 0x1db954, 0.5));
        const sun = new THREE.DirectionalLight(0xffffff, 2.2);
        sun.position.set(3, 4, 2);
        this.scene.add(sun);

        this.controls = new OrbitControls(this.camera, this.canvas);
        this.controls.enableDamping = true;
        this.controls.minDistance = 1.8;
        this.controls.maxDistance = 6;

        this.onResize = () => {
            const w = this.box.clientWidth;
            const h = this.box.clientHeight;
            if (!w || !h) return;
            this.camera.aspect = w / h;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(w, h, false);
        };
        window.addEventListener('resize', this.onResize);
    }

    loadModel(modelPath) {
        const loader = new GLTFLoader();
        loader.load(
            modelPath,
            (gltf) => {
                this.model = gltf.scene;
                this.scene.add(this.model);
                this.hint.style.display = 'none';
            },
            undefined,
            () => {
                this.hint.textContent = 'Не удалось загрузить 3D-модель. Откройте сайт через Live Server.';
            }
        );
    }

    animate() {
        // Если страницу сменили и канваса уже нет в документе, останавливаем цикл
        if (!this.canvas.isConnected) {
            this.destroy();
            return;
        }
        requestAnimationFrame(this.animate.bind(this));

        if (this.model) {
            this.model.rotation.y += 0.008;
        }
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    destroy() {
        window.removeEventListener('resize', this.onResize);
        this.controls.dispose();
        this.renderer.dispose();
    }
}
