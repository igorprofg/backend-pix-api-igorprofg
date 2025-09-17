import express, {Request, Response} from 'express';
import pgCon from './database/db';

const app = express()
app.use(express.json())

app.post("/usuario",
    async (req:Request, resp:Response) => {
        const dadosUsuario = req.body

        const idUsuario = await pgCon.query("INSERT INTO usuarios( cpf_cnpj, nome, telefone, rua, bairro, cidade, numero_conta) VALUES ($1, $2, $3, $4, $5, $6, $7) returning id",[
            dadosUsuario.cpf_cnpj,
            dadosUsuario.nome,
            dadosUsuario.telefone,
            dadosUsuario.rua,
            dadosUsuario.bairro,
            dadosUsuario.cidade,
            dadosUsuario.numero_conta
        ])

        resp.statusCode=201;
        resp.statusMessage="Usuário criado"
        resp.json({
            "usuarioId":idUsuario.rows[0].id
        })

    }
)

app.get("/usuario/:id/:idade",
    async (req:Request, resp:Response) =>{
        const userId = req.params.id;
        const userAge = req.params.idade;

        const usuarios = await pgCon.query("select * from usuarios")
        
        resp.statusCode=200;
        resp.statusMessage="Requisição recebida"
        resp.json(
            usuarios.rows
        )
    }
 )



app.listen(4000, ()=>{
    console.log("Estou ouvindo...")
})


