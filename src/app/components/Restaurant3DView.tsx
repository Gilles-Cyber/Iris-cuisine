import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html, useCursor, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { TableData } from '../data/tables';

interface Restaurant3DViewProps {
    tables: TableData[];
    onSelectTable: (tableId: string) => void;
    selectedTableId?: string;
    reservedTableIds?: string[];
}

const TableMesh = ({
    table,
    onSelect,
    isSelected,
    isReserved
}: {
    table: TableData;
    onSelect: (id: string) => void;
    isSelected: boolean;
    isReserved: boolean;
}) => {
    const [hovered, setHovered] = useState(false);
    useCursor(hovered);

    // Generate a pseudo-random position based on table ID if not strictly defined
    // For now, we'll map them in a simple grid or circle for demo purposes
    // Real implementation would have coordinates in TableData
    const getPosition = (id: string): [number, number, number] => {
        const idNum = parseInt(id.replace('T', ''));
        const radius = 4;
        const angle = (idNum * 2 * Math.PI) / 10; // Distribute 10 tables
        return [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
    };

    const position = getPosition(table.id);

    // Color logic
    let color = '#d4a373'; // Default wood
    if (isReserved) color = '#ef4444'; // Red if reserved
    else if (isSelected) color = '#3b82f6'; // Blue if selected
    else if (hovered) color = '#e9c46a'; // Gold on hover

    return (
        <group position={position} onClick={(e) => { e.stopPropagation(); !isReserved && onSelect(table.id); }} onPointerOver={() => !isReserved && setHovered(true)} onPointerOut={() => setHovered(false)}>
            {/* Table Top */}
            <mesh position={[0, 0.75, 0]}>
                <cylinderGeometry args={[0.6, 0.6, 0.05, 32]} />
                <meshStandardMaterial color={color} />
            </mesh>

            {/* Table Leg */}
            <mesh position={[0, 0.375, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.75, 8]} />
                <meshStandardMaterial color="#4b5563" />
            </mesh>

            {/* Base */}
            <mesh position={[0, 0.025, 0]}>
                <cylinderGeometry args={[0.3, 0.3, 0.05, 16]} />
                <meshStandardMaterial color="#4b5563" />
            </mesh>

            {/* Chairs - Simplified */}
            {Array.from({ length: table.capacity }).map((_, i) => {
                const angle = (i * 2 * Math.PI) / table.capacity;
                const chairX = Math.cos(angle) * 0.9;
                const chairZ = Math.sin(angle) * 0.9;
                return (
                    <mesh key={i} position={[chairX, 0.25, chairZ]}>
                        <boxGeometry args={[0.3, 0.5, 0.3]} />
                        <meshStandardMaterial color="#8d6e63" />
                    </mesh>
                );
            })}

            {/* Tooltip */}
            {hovered && (
                <Html position={[0, 1.5, 0]} center>
                    <div className="bg-white/90 p-2 rounded-lg shadow-lg text-sm pointer-events-none whitespace-nowrap border border-primary/20 backdrop-blur-sm">
                        <p className="font-bold text-primary">{table.name}</p>
                        <p className="text-gray-600">{table.capacity} pers.</p>
                        {table.zone && <p className="text-xs text-gray-400">{table.zone}</p>}
                    </div>
                </Html>
            )}
        </group>
    );
};

const Room = () => {
    return (
        <group>
            {/* Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
                <planeGeometry args={[20, 20]} />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>

            {/* Walls */}
            {/* Back Wall with Window */}
            <group position={[0, 2.5, -10]}>
                <mesh position={[0, 0, 0]}>
                    <boxGeometry args={[20, 5, 0.1]} />
                    <meshStandardMaterial color="#f3f4f6" />
                </mesh>
                {/* Window Frame */}
                <mesh position={[0, 0, 0.1]}>
                    <boxGeometry args={[6, 3, 0.2]} />
                    <meshStandardMaterial color="#1f2937" />
                </mesh>
                {/* Glass */}
                <mesh position={[0, 0, 0.1]}>
                    <boxGeometry args={[5.8, 2.8, 0.2]} />
                    <meshStandardMaterial color="#93c5fd" transparent opacity={0.3} />
                </mesh>
                <Text position={[0, 2, 0.2]} fontSize={0.5} color="black">
                    Vue Panoramique
                </Text>
            </group>

            {/* Side Walls */}
            <mesh position={[-10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
                <boxGeometry args={[20, 5, 0.1]} />
                <meshStandardMaterial color="#e5e7eb" />
            </mesh>
            <mesh position={[10, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
                <boxGeometry args={[20, 5, 0.1]} />
                <meshStandardMaterial color="#e5e7eb" />
            </mesh>
        </group>
    );
};

export const Restaurant3DView: React.FC<Restaurant3DViewProps> = ({
    tables,
    onSelectTable,
    selectedTableId,
    reservedTableIds = []
}) => {
    return (
        <div className="w-full h-[500px] rounded-xl overflow-hidden border border-border shadow-inner bg-gray-50 relative">
            <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-md p-3 rounded-lg shadow-sm">
                <h3 className="font-semibold text-primary mb-1">Vue 360°</h3>
                <p className="text-xs text-muted-foreground">Cliquez sur une table pour la sélectionner</p>
                <div className="flex gap-2 mt-2 text-xs">
                    <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-blue-500"></div>Sélection</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-red-500"></div>Réservé</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#d4a373]"></div>Libre</div>
                </div>
            </div>

            <Canvas camera={{ position: [8, 8, 8], fov: 50 }}>
                <OrbitControls
                    maxPolarAngle={Math.PI / 2.2} // Prevent going under the floor
                    minDistance={5}
                    maxDistance={15}
                />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Environment preset="city" />

                <Room />

                {tables.map((table) => (
                    <TableMesh
                        key={table.id}
                        table={table}
                        onSelect={onSelectTable}
                        isSelected={selectedTableId === table.id}
                        isReserved={reservedTableIds.includes(table.id)}
                    />
                ))}

                {/* Decor - Plants */}
                <mesh position={[8, 0.5, -8]}>
                    <cylinderGeometry args={[0.5, 0.3, 1]} />
                    <meshStandardMaterial color="#2d6a4f" />
                </mesh>
                <mesh position={[-8, 0.5, -8]}>
                    <cylinderGeometry args={[0.5, 0.3, 1]} />
                    <meshStandardMaterial color="#2d6a4f" />
                </mesh>

            </Canvas>
        </div>
    );
};
