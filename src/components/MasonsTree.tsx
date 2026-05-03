import React from 'react';
import ReactFlow, {
    Node,
    Edge,
    MarkerType,
    Position,
    Handle,
    NodeProps,
    EdgeProps,
    getSmoothStepPath,
    BaseEdge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import classes from './MasonsTree.module.css';

const DEFAULT_MARKER = {
    type: MarkerType.Arrow,
    color: 'rgb(255, 255, 255)',
    width: 20,
    height: 20,
};

// edge с использованием getSmoothStepPath для создания стрелочных ребер
interface SmoothStepEdgeProps extends EdgeProps {
    borderRadius?: number;
    offset?: number;
    stepPosition?: number;
}

// Компонент для отображения более 2х узлов
const CustomNode: React.FC<NodeProps> = ({ data }) => {
    return (
        <div>
            <div className={classes.nodeLabel}>{data.label}</div>
            {/* Handle наверху */}
            <Handle
                type="source"
                position={Position.Top}
                id="top-source"
                style={{ top: '-5px', background: '#555' }}
            />
            <Handle
                type="target"
                position={Position.Top}
                id="top-target"
                style={{ top: '-5px', background: '#555' }}
            />
            {/* Handle справа */}
            <Handle
                type="source"
                position={Position.Right}
                id="right-source"
                style={{ right: '-5px', background: '#555' }}
            />
            <Handle
                type="target"
                position={Position.Right}
                id="right-target"
                style={{ right: '-5px', background: '#555' }}
            />
            {/* Handle снизу */}
            <Handle
                type="source"
                position={Position.Bottom}
                id="bottom-source"
                style={{ bottom: '-5px', background: '#555' }}
            />
            <Handle
                type="target"
                position={Position.Bottom}
                id="bottom-target"
                style={{ bottom: '-5px', background: '#555' }}
            />
            {/* Handle слева */}
            <Handle
                type="source"
                position={Position.Left}
                id="left-source"
                style={{ left: '-5px', background: '#555' }}
            />
            <Handle
                type="target"
                position={Position.Left}
                id="left-target"
                style={{ left: '-5px', background: '#555' }}
            />
        </div>
    );
};

const SmoothStepEdge: React.FC<SmoothStepEdgeProps> = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
    markerStart,
    borderRadius = 0,
    offset = 1,
    stepPosition = 0.1,
    data,
}) => {
    const finalStepPosition = data?.stepPosition ?? stepPosition;
    const [edgePath] = getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
        borderRadius,
        offset,
        stepPosition: finalStepPosition,
    } as any);

    return (
        <>
            <BaseEdge
                id={id}
                path={edgePath}
                style={style}
                markerEnd={markerEnd}
                markerStart={markerStart}
            />
        </>
    );
};

const MasonsTree: React.FC = () => {
    // Массив узлов
    const nodes: Node[] = [
        {
            id: 'allixaar',
            type: 'customNode',
            data: { label: 'Алликсаар' },
            position: { x: 20, y: 47 },
        },
        {
            id: 'stanislav',
            type: 'customNode',
            data: { label: 'Станислав\nКлитотехнис' },
            position: { x: 141, y: 180 },
        },
        {
            id: 'lyudmila',
            type: 'customNode',
            data: { label: 'Людмила\nВодолазская' },
            position: { x: 263, y: 262 },
        },
        {
            id: 'olga',
            type: 'customNode',
            data: { label: 'Ольга Боргдорф' },
            position: { x: 263, y: 345 },
        },
        {
            id: 'sergey',
            type: 'customNode',
            data: { label: 'Сергей Брус' },
            position: { x: 263, y: 528 },
        },
        {
            id: 'igor',
            type: 'customNode',
            data: { label: 'Игорь Зверёк' },
            position: { x: 144, y: 589 },
        },
        {
            id: 'anton',
            type: 'customNode',
            data: { label: 'Антон Строй' },
            position: { x: 144, y: 649 },
        },
        {
            id: 'duhast',
            type: 'customNode',
            data: { label: `Ду Хаст\nВячеславович` },
            position: { x: 742, y: 37 },
        },
        {
            id: 'anastasia',
            type: 'customNode',
            data: { label: 'Анастасия Ширинкина' },
            position: { x: 742, y: 119 },
        },
        {
            id: 'alexander',
            type: 'customNode',
            data: { label: 'Александр Троян' },
            position: { x: 742, y: 190 },
        },
        {
            id: 'dmitry',
            type: 'customNode',
            data: { label: 'Дмитрий Возигнуй' },
            position: { x: 742, y: 345 },
        },
        {
            id: 'kristina',
            type: 'customNode',
            data: { label: 'Кристина Болтушкина' },
            position: { x: 742, y: 404 },
        },
        {
            id: 'maxim',
            type: 'customNode',
            data: { label: 'Максим Висюлькин' },
            position: { x: 742, y: 467 },
        },
    ];

    //пути между узлами
    const edges: Edge[] = [
        {
            id: 'e1',
            source: 'stanislav',
            target: 'allixaar',
            type: 'smoothstep',
            sourceHandle: 'left-source',
            targetHandle: 'bottom-target',
        },

        {
            id: 'e2',
            source: 'lyudmila',
            target: 'stanislav',
            type: 'smoothstep',
            sourceHandle: 'left-source',
            targetHandle: 'bottom-target',
        },
        {
            id: 'e3',
            source: 'olga',
            target: 'stanislav',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'bottom-target',
        },
        {
            id: 'e4',
            source: 'sergey',
            target: 'stanislav',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'bottom-target',
            markerEnd: DEFAULT_MARKER,
        },

        {
            id: 'e5',
            source: 'allixaar',
            target: 'anastasia',
            type: 'smoothstep',
            sourceHandle: 'right-source',
            targetHandle: 'left-target',
            data: { stepPosition: 0 },
        },
        {
            id: 'e6',
            source: 'allixaar',
            target: 'duhast',
            type: 'step',
            sourceHandle: 'right-source',
            targetHandle: 'left-target',
            markerStart: DEFAULT_MARKER,
        },
        {
            id: 'e7',
            source: 'alexander',
            target: 'stanislav',
            type: 'smoothstep',
            sourceHandle: 'left-source',
            targetHandle: 'right-target',
            markerEnd: DEFAULT_MARKER,
        },
        {
            id: 'e8',
            source: 'dmitry',
            target: 'olga',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'right-target',
            markerEnd: DEFAULT_MARKER,
        },
        {
            id: 'e9',
            source: 'kristina',
            target: 'olga',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'right-target',
        },
        {
            id: 'e10',
            source: 'maxim',
            target: 'olga',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'right-target',
        },
        {
            id: 'e11',
            source: 'igor',
            target: 'allixaar',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'bottom-target',
            markerEnd: DEFAULT_MARKER,
        },
        {
            id: 'e12',
            source: 'anton',
            target: 'allixaar',
            type: 'step',
            sourceHandle: 'left-source',
            targetHandle: 'bottom-target',
        },
        {
            id: 'e13',
            source: 'maxim',
            target: 'dmitry',
            type: 'step',
            sourceHandle: 'right-source',
            targetHandle: 'right-target',
            markerEnd: DEFAULT_MARKER,
        },
    ];

    const nodeTypes = { customNode: CustomNode };
    const edgeTypes = { smoothstep: SmoothStepEdge };

    return (
        <div className={classes.mainContent}>
            <h1 className={classes.title}>Массонны Самсона</h1>
            <ReactFlow
                className={classes.reactflow}
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                fitView={false}
                edgesUpdatable={false}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                panOnDrag={false}
                zoomOnScroll={false}
                zoomOnPinch={false}
                zoomOnDoubleClick={false}
                defaultViewport={{ x: 0, y: 0, zoom: 1 }}
            />
        </div>
    );
};

export default MasonsTree;
