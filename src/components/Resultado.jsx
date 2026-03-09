//Desestruturando o resultado para pegar o valor
const Tabela =({resultado})=>{
 const valor=parseFloat(resultado);

 console.log(valor);

  if(resultado <18.5){
    return(
    <>
      <td>Abaixo do Peso</td>
      <td>Abaixo de 18.5</td>
    </>
    )
  }else if(resultado >=18.5 && resultado <25){
    return(
      <>
        <td>Peso Normal</td>
        <td>18.5 - 24.9</td>
      </>
    )
  }else if(resultado >=25 && resultado <30){
    return(
      <>
       <td>Sobre Peso</td>
        <td>25 - 29.9</td>
      </> 
    )
  }else{
    return(
      <>
        <td>Obsedidade Grau-I</td>
        <td>Maior ou igual a 40</td>
      </>
    )
  }
}

const Resultado = ({ resultado }) => {
  return (
    <div>
      <div className="resultado">
        <h2>
          Seu IMC é de: <span className="img-span">{resultado}</span>
        </h2>
      </div>
      <table className="tabela">
        <thead className="tableHead">
          <tr>
            <th>Classificação</th>
            <th>Faixa de IMC</th>
          </tr>
        </thead>
        <tbody className="tableBody">
            <tr>
                <Tabela resultado={resultado} />
            </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Resultado;