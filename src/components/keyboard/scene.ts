// Adapted from Naresh Khatri's MIT-licensed 3d-portfolio keyboard scene.
import { createDocument, createMaterial, newId, type ChibiDocument, type ChibiMaterial, type ChibiNode, type Vec3 } from '@chibi3d/runtime/schema';
import { skills, type Skill } from '@/data/skills';
import { createKeyWell } from './key-well';

const kit = { pitch: 1.04468, keyY: 1.21117, logoY: 0.13985, halfWidth: 3.67448, halfDepth: 2.57744 };
const logos: Partial<Record<Skill['name'], string>> = {
  JavaScript: 'js', TypeScript: 'ts', React: 'react', 'Tailwind CSS': 'tailwind',
  Git: 'git', Python: 'python', SQLite: 'sqlite', Vite: 'vite',
};

function legend(skill: Skill) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">' +
    '<g fill="#e8fcff" text-anchor="middle" font-family="monospace">' +
    (logos[skill.name] ? '' : '<text x="128" y="135" font-size="' + (skill.label.length > 4 ? 51 : 62) + '" font-weight="bold">' + skill.label + '</text>') +
    '<text x="128" y="193" font-size="38">' + skill.shortcut + '</text></g></svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

export function createKeyboardScene(compact: boolean) {
  const columns = compact ? 4 : 7;
  const rows = Math.ceil(skills.length / columns);
  const doc = createDocument('Althia’s skills keyboard');
  doc.root = [];
  doc.nodes = {};
  doc.materials = {};
  doc.environment = { ...doc.environment, preset: null, shadows: false, softShadows: false, ao: false, bloom: false, exposure: 1.1, toneMapping: 'linear' };
  doc.camera = { position: [2.1, 13, 9.8], target: [0, 0.62, 0], fov: compact ? 36 : 30, parallax: 0 };
  doc.editor.grid = false;
  const assetId = newId('as');
  doc.assets[assetId] = { id: assetId, kind: 'glb', name: '/assets/keyboard/keycaps.glb', hash: '0101f5f6f7ac426e0cca9bdbc1c96a752b06b03d9d24d3553209a44b028f3b8e', size: 204284 };

  function add(node: ChibiNode, parent?: string) {
    doc.nodes[node.id] = node;
    (parent ? doc.nodes[parent].children : doc.root).push(node.id);
    return node.id;
  }
  const transform = (position: Vec3 = [0, 0, 0], rotation: Vec3 = [0, 0, 0]) => ({ position, rotation, scale: [1, 1, 1] as Vec3 });
  function material(name: string, patch: Partial<ChibiMaterial>) {
    const id = newId('mt');
    doc.materials[id] = { ...createMaterial(id, name), ...patch };
    return id;
  }
  for (const [name, position, color, intensity] of [
    ['Key light', [1, 8, 4], '#e0f5ff', 3.1],
    ['Cyan rim', [-4, 4, -5], '#06d1ef', 1.8],
    ['Fill', [4, 3, -2], '#96aeff', 1.0],
  ] as const) {
    add({ id: newId('nd'), name, type: 'light', visible: true, children: [],
      transform: transform([...position]), light: { kind: 'directional', color, intensity, castShadow: false } });
  }

  const board = add({ id: newId('nd'), name: 'Keyboard', type: 'group', visible: true, children: [], transform: transform() });
  const outerX = kit.halfWidth + (columns - 6) * kit.pitch / 2;
  const outerZ = kit.halfDepth + (rows - 4) * kit.pitch / 2;
  const shell = material('Case', { color: '#172e42', roughness: 0.55 });
  const plate = material('Switch plate', { color: '#071322', roughness: 0.82 });
  const well = createKeyWell(outerX, outerZ, (columns - 1) * kit.pitch + 1, (rows - 1) * kit.pitch + 1);
  for (const [name, geometry, materialId, x] of [
    ['Case edge', well.edge, shell, 0], ['Case rim', well.shelf, shell, well.shelfCenter],
    ['Case body', well.body, shell, 0], ['Switch plate', well.plate, plate, 0],
  ] as const) {
    add({ id: newId('nd'), name, type: 'mesh', geometry, materialId,
      visible: true, castShadow: false, receiveShadow: false, children: [], transform: transform([x, 0, 0]) }, board);
  }

  const keys = skills.map((skill, index) => {
    const cap = material(skill.name, { color: skill.color, roughness: 0.4, clearcoat: 0.14 });
    const x = (index % columns - (columns - 1) / 2) * kit.pitch;
    const z = (Math.floor(index / columns) - (rows - 1) / 2) * kit.pitch;
    const nodeId = add({ id: newId('nd'), name: skill.name, type: 'model', path: '0', assetId, materialId: cap,
      visible: true, castShadow: false, receiveShadow: false, children: [], transform: transform([x, kit.keyY, z]) }, board);
    const iconId = newId('as');
    doc.assets[iconId] = { id: iconId, kind: 'texture', name: legend(skill), hash: 'legend-' + index, size: 0 };
    const icon = material(skill.name + ' legend', { color: '#ffffff', transparent: true, roughness: 0.85,
      maps: { map: iconId, normalMap: null, roughnessMap: null } });
    add({ id: newId('nd'), name: skill.name + ' legend', type: 'mesh', materialId: icon,
      geometry: { kind: 'plane', params: { width: 0.66, height: 0.66 } },
      transform: transform([0, kit.logoY, 0], [-Math.PI / 2, 0, 0]), visible: true, castShadow: false, receiveShadow: false, children: [] }, nodeId);
    const logo = logos[skill.name];
    if (logo) {
      const logoId = newId('as');
      doc.assets[logoId] = { id: logoId, kind: 'texture', name: '/assets/keyboard/logos/' + logo + '.svg', hash: 'logo-' + logo, size: 0 };
      const logoMaterial = material(skill.name + ' logo', { color: '#ffffff', transparent: true, roughness: 0.85,
        maps: { map: logoId, normalMap: null, roughnessMap: null } });
      add({ id: newId('nd'), name: skill.name + ' logo', type: 'mesh', materialId: logoMaterial,
        geometry: { kind: 'plane', params: { width: 0.27, height: 0.27 } },
        transform: transform([0, kit.logoY + 0.002, -0.115], [-Math.PI / 2, 0, 0]), visible: true, castShadow: false, receiveShadow: false, children: [] }, nodeId);
    }
    const pressedStateId = newId('st');
    doc.states[pressedStateId] = { id: pressedStateId, nodeId, name: 'Pressed', overrides: {
      [nodeId]: { 'transform.position': [x, kit.keyY - 0.36, z] },
    } };
    return { nodeId, pressedStateId, cap, skill };
  });
  return { doc, keys, targets: keys.map((key) => key.nodeId) };
}

export const resolveAsset = async (asset: ChibiDocument['assets'][string]) => asset.name;

