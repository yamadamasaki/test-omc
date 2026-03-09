import styles from './Toolbar.module.css';

interface ToolbarProps {
  addNode: (label?: string) => void;
}

export function Toolbar({ addNode }: ToolbarProps) {
  const handleAddNode = () => {
    addNode('New Node');
  };

  return (
    <div className={styles.toolbar}>
      <button className={styles.button} onClick={handleAddNode}>
        ノード追加
      </button>
    </div>
  );
}
