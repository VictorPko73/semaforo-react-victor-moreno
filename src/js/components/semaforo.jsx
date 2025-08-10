import React, { useState } from "react";

function Semaforo() {
  const [activeLight, setActiveLight] = useState('');
  const [colorExtra, setColorExtra] = useState(false);

  const extraColor = 'purple';

  const lightChange = (color) => {
    setActiveLight(prev => (prev === color ? '' : color));
  };

  const extraLight = () => {
    if(!colorExtra) setColorExtra(true);
  }

  return (
    <div className="container">
      <div className="traffic-light">
        <div
          className={`light red ${activeLight === 'red' ? 'active' : ''}`}
          onClick={() => lightChange('red')}
          
        />
        <div
          className={`light yellow ${activeLight === 'yellow' ? 'active' : ''}`}
          onClick={() => lightChange('yellow')}
          
        />
        <div
          className={`light green ${activeLight === 'green' ? 'active' : ''}`}
          onClick={() => lightChange('green')}
          
        />
        {colorExtra && (
         <div
            className={`light purple ${activeLight === extraColor ? 'active' : ''}`}
            onClick={() => lightChange(extraColor)}
            
            
          />
        )}
      
        
      </div>

      <div className="controls">
        <button onClick={() => lightChange('red')}>Rojo</button>
        <button onClick={() => lightChange('yellow')}>Amarillo</button>
        <button onClick={() => lightChange('green')}>Verde</button>
        <button onClick={() => setActiveLight('')}>Apagar</button>
        <button onClick={extraLight} disabled={colorExtra}>
          Añadir color extra
        </button>
        {colorExtra && (
          <button onClick={() => lightChange(extraColor)}>
            Morado
          </button>
        )}
        
      </div>
    </div>
  );
}

export default Semaforo;