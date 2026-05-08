import { EditButton } from './EditButton';


const styles = {
  width: 300,
  height: 200,
  margin: 30,
  borderRadius: 8,
  backgroundColor: 'tan',
  display: 'flex',
  'flex-direction': 'column',
  justifyContent: 'center',
  alignItems: 'center'
};


export const Card = () => {
  return (
    <div style={styles}>
      <p style={{ marginBlock: 0, fontSize: '1.5rem' }}>山田 太郎</p>

      <EditButton />
    </div>
  );
};
