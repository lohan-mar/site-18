"use client";

import React from "react"

import { useState } from "react";
import { Send, Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="contato" className="py-24 px-6 bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-mono text-accent mb-4">{"// CONTATO"}</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Vamos construir algo{" "}
              <span className="text-accent">incrivel</span>?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Conte-nos sobre seu projeto e receba um orcamento personalizado em ate 24 horas. 
              Estamos prontos para transformar sua ideia em realidade.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground font-medium">contato@nexusdev.com.br</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Telefone</p>
                  <p className="text-foreground font-medium">+55 (11) 99999-9999</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Localizacao</p>
                  <p className="text-foreground font-medium">Sao Paulo, Brasil (Remoto)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nome
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="w-full px-4 py-3 bg-secondary border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none transition-colors"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full px-4 py-3 bg-secondary border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none transition-colors"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Empresa
                  </label>
                  <input
                    id="company"
                    type="text"
                    className="w-full px-4 py-3 bg-secondary border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none transition-colors"
                    placeholder="Nome da empresa"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-foreground mb-2">
                    Orcamento
                  </label>
                  <select
                    id="budget"
                    className="w-full px-4 py-3 bg-secondary border border-border rounded text-foreground focus:border-accent focus:outline-none transition-colors"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="">Selecione</option>
                    <option value="5k-10k">R$ 5.000 - R$ 10.000</option>
                    <option value="10k-25k">R$ 10.000 - R$ 25.000</option>
                    <option value="25k-50k">R$ 25.000 - R$ 50.000</option>
                    <option value="50k+">R$ 50.000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Conte-nos sobre seu projeto..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                Enviar Mensagem
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
