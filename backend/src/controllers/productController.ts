import { Request, Response } from 'express'
import { db } from '../database/connection';

// GET /produtos (aceitar ?q= para busca por nome, ex: whereILike igual ao exemplo de /users)
export const getProducts = async (req: Request, res: Response) => {
    // TODO: buscar todos os produtos na tabela `produtos`
    // Dica: usar req.query.q para filtrar por nome (whereILike)
    const { q } = req.query

    const productsQuery = db('produtos')

    if ((productsQuery)) {
        productsQuery.whereILike('nome', `%${String(q)}%`)
        return res.status(200).json(await productsQuery)
    }

}

// GET /produtos/:id
export const getProductById = async (req: Request, res: Response) => {
    // TODO: buscar um produto pelo id (req.parsams.id)
    // Se não encontrar, retornar 404
    const { id } = req.params

    const productsQuery = db('produtos')

    if((productsQuery)){
        productsQuery.where({ id })
        return res.status(200).json(await productsQuery)
    }

}

// POST /produtos
export const createProduct = async (req: Request, res: Response) => {
    // TODO: inserir um novo produto (req.body: nome, descricao, preco, quantidade)
    const {}
}

// PUT /produtos/:id
export const updateProduct = async (req: Request, res: Response) => {
    // TODO: atualizar um produto existente (req.params.id + req.body)
    // Se não encontrar, retornar 404
}

// DELETE /produtos/:id
export const deleteProduct = async (req: Request, res: Response) => {
    // TODO: remover um produto pelo id (req.params.id)
    // Se não encontrar, retornar 404
}
