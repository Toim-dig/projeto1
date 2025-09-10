const TemplateExpressions = () => {

    const name = "Antonio";
    const data = {
        idade: 30,
        profissao: 'Programador'
    };

return (
    <div>
        <h1>Olá {name} , tudo bem?</h1>
        <p>voce atua como: {data.profissao}</p>
       
    </div>
)
}
export default TemplateExpressions;
        