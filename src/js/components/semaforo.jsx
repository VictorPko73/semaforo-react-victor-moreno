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
    
    <div className="container1 col-sm-12">
      <div>
        <h1>TRAFFICT LIGHT</h1>
      </div>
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
        <div className="col-">
        <button className="btnRed" onClick={() => lightChange('red')}>Rojo</button>
        <button className="btnYellow" onClick={() => lightChange('yellow')}>Amarillo</button>
        <button className="btnGreen" onClick={() => lightChange('green')}>Verde</button>
        <button className="btnOff" onClick={() => setActiveLight('')}>Apagar</button>
        <button className="btnInsert" onClick={extraLight} disabled={colorExtra}>
          Añadir color extra
        </button>
        {colorExtra && (
          <button className="btnPurple" onClick={() => lightChange(extraColor)}>
            Morado
          </button>
        )}
       </div>
      </div>
    </div>
  );
}

export default Semaforo;