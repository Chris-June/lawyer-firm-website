"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { fragmentShader } from "./shaders/fragmentShader";
import { vertexShader } from "./shaders/vertexShader";

export function FlowShader() {
    const mesh = useRef<THREE.Mesh>(null);

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uColor1: { value: new THREE.Color("#0a0808") }, // Deep Onyx
            uColor2: { value: new THREE.Color("#2a1a1a") }, // Monolithic Crimson
            uAccent: { value: new THREE.Color("#c5a572") }, // Gilded Brass
        }),
        []
    );

    useFrame((state) => {
        if (mesh.current && (mesh.current.material as THREE.ShaderMaterial).uniforms) {
            (mesh.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <mesh ref={mesh} scale={[5, 5, 1]}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <shaderMaterial
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
                transparent={true}
            />
        </mesh>
    );
}
