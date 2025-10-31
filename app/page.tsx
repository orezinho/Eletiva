import { ArrowRight, Recycle, TrendingUp, Leaf, Factory, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <RefreshCw className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">Feicon</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#linear" className="text-gray-600 hover:text-gray-900 transition-colors">
                Economia Linear
              </a>
              <a href="#circular" className="text-gray-600 hover:text-gray-900 transition-colors">
                Economia Circular
              </a>
              <a href="#comparison" className="text-gray-600 hover:text-gray-900 transition-colors">
                Comparação
              </a>
              <a href="#examples" className="text-gray-600 hover:text-gray-900 transition-colors">
                Exemplos
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-200">Modelos Econômicos Explicados</Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Economia Linear vs
            <span className="text-green-600"> Circular</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Descubra as diferenças fundamentais entre os modelos econômicos lineares tradicionais e as abordagens
            circulares sustentáveis que estão remodelando nosso futuro.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700" asChild>
              <a href="#linear">
                Começar a Aprender
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section id="linear" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp className="h-12 w-12 text-red-500" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Economia Linear</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              O modelo tradicional "extrair-produzir-descartar" que dominou os processos industriais por séculos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Como Funciona</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-600 font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Extrair Recursos</h4>
                    <p className="text-gray-600">Matérias-primas são extraídas do meio ambiente</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-600 font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Fabricar Produtos</h4>
                    <p className="text-gray-600">Materiais são processados em bens de consumo</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-600 font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Consumir e Descartar</h4>
                    <p className="text-gray-600">Produtos são usados e depois descartados como lixo</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="text-center">
                  <Factory className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Extrair</span>
                </div>
                <ArrowRight className="h-6 w-6 text-red-400" />
                <div className="text-center">
                  <Factory className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Produzir</span>
                </div>
                <ArrowRight className="h-6 w-6 text-red-400" />
                <div className="text-center">
                  <Factory className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Descartar</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-red-600 font-semibold">Fluxo Unidirecional</p>
                <p className="text-sm text-gray-600 mt-2">
                  Os recursos fluem em uma única direção da extração ao descarte
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">Desafios</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Esgotamento de recursos</li>
                  <li>• Poluição ambiental</li>
                  <li>• Acúmulo de resíduos</li>
                  <li>• Crescimento insustentável</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-600">Exemplos</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Indústria de fast fashion</li>
                  <li>• Plásticos descartáveis</li>
                  <li>• Manufatura tradicional</li>
                  <li>• Obsolescência programada</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-yellow-200">
              <CardHeader>
                <CardTitle className="text-yellow-600">Impacto</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Mudanças climáticas</li>
                  <li>• Perda de biodiversidade</li>
                  <li>• Escassez de recursos</li>
                  <li>• Ineficiência econômica</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="circular" className="py-20 px-4 bg-green-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Recycle className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Economia Circular</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Uma abordagem regenerativa que elimina resíduos através do design e mantém materiais em uso pelo maior
              tempo possível.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-green-100 p-8 rounded-2xl">
              <div className="relative">
                <div className="flex items-center justify-center">
                  <div className="w-32 h-32 border-4 border-green-500 rounded-full flex items-center justify-center relative">
                    <RefreshCw className="h-12 w-12 text-green-600" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">♻</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-green-700 font-semibold">Ciclo Contínuo</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Materiais circulam em ciclos fechados, minimizando resíduos
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Princípios Fundamentais</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Leaf className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Eliminar Resíduos no Design</h4>
                    <p className="text-gray-600">
                      Produtos projetados para durabilidade, reutilização e reciclabilidade
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <RefreshCw className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Manter Produtos em Uso</h4>
                    <p className="text-gray-600">
                      Estender ciclos de vida através de reparo, recondicionamento e compartilhamento
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Recycle className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Regenerar Sistemas</h4>
                    <p className="text-gray-600">Devolver nutrientes valiosos à biosfera e à economia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-600">Benefícios</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Redução do impacto ambiental</li>
                  <li>• Eficiência de recursos</li>
                  <li>• Oportunidades econômicas</li>
                  <li>• Motor de inovação</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-emerald-200">
              <CardHeader>
                <CardTitle className="text-emerald-600">Exemplos</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Produto como Serviço</li>
                  <li>• Simbiose industrial</li>
                  <li>• Design biomimético</li>
                  <li>• Economia compartilhada</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-teal-200">
              <CardHeader>
                <CardTitle className="text-teal-600">Estratégias</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Reduzir, Reutilizar, Reciclar</li>
                  <li>• Design modular</li>
                  <li>• Recuperação de materiais</li>
                  <li>• Energia renovável</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="comparison" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comparação Lado a Lado</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compreendendo as principais diferenças entre os modelos econômicos linear e circular.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-red-200">
              <CardHeader className="bg-red-50">
                <CardTitle className="text-red-600 flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Economia Linear
                </CardTitle>
                <CardDescription>Modelo tradicional "extrair-produzir-descartar"</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Fluxo de Recursos</h4>
                    <p className="text-sm text-gray-600">Unidirecional: Extrair → Produzir → Descartar</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Gestão de Resíduos</h4>
                    <p className="text-sm text-gray-600">Soluções de fim de linha, aterros sanitários</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Modelo de Negócio</h4>
                    <p className="text-sm text-gray-600">Vender produtos, obsolescência programada</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Impacto Ambiental</h4>
                    <p className="text-sm text-gray-600">Alto esgotamento de recursos, poluição</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="bg-green-50">
                <CardTitle className="text-green-600 flex items-center">
                  <Recycle className="mr-2 h-5 w-5" />
                  Economia Circular
                </CardTitle>
                <CardDescription>Modelo regenerativo "reduzir-reutilizar-reciclar"</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Fluxo de Recursos</h4>
                    <p className="text-sm text-gray-600">Ciclos circulares: Reduzir → Reutilizar → Reciclar</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Gestão de Resíduos</h4>
                    <p className="text-sm text-gray-600">Resíduo como recurso, ciclos fechados</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Modelo de Negócio</h4>
                    <p className="text-sm text-gray-600">Baseado em serviços, longevidade do produto</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Impacto Ambiental</h4>
                    <p className="text-sm text-gray-600">Regenerativo, resíduos mínimos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="examples" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Exemplos do Mundo Real</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empresas de Mauá, SP liderando a transição para práticas de economia circular.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Vertas</CardTitle>
                <CardDescription>Gestão Ambiental e Logística Reversa</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Empresa de Mauá especializada em logística reversa integrada, mineração urbana (reciclagem de
                  eletrônicos) e gestão de resíduos, mantendo materiais em uso pelo maior tempo possível.
                </p>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Logística Reversa
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Brasil Nutri Ambiental</CardTitle>
                <CardDescription>Soluções Ambientais</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Gestão integrada de resíduos, revalorização energética e fabricação de biogás. Transforma resíduos em
                  recursos valiosos através de processos circulares.
                </p>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Valorização de Resíduos
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Grupo Lara</CardTitle>
                <CardDescription>Gestão Sustentável</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Sediado em Mauá, atua na gestão de resíduos sólidos, tratamento de água e esgoto, e geração de energia
                  limpa, promovendo sustentabilidade em múltiplas frentes.
                </p>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Energia Limpa
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-green-600">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl font-bold text-white mb-6">Pronto para Aprender Mais?</h2>
          <p className="text-xl text-green-100 mb-8">
            Explore recursos adicionais e descubra como você pode contribuir para a transição da economia circular.
          </p>
          <div className="flex justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSc00BRR9Bg8jGvMukc3nMh0LBBeVc18Aqfjy57L6gMspBf6lQ/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">
                Fazer o Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <RefreshCw className="h-6 w-6 text-green-400" />
                <span className="text-xl font-bold">Feicon</span>
              </div>
              <p className="text-gray-400 text-sm">
                Educando sobre modelos econômicos sustentáveis para um futuro melhor.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#linear" className="hover:text-white transition-colors">
                    Economia Linear
                  </a>
                </li>
                <li>
                  <a href="#circular" className="hover:text-white transition-colors">
                    Economia Circular
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-white transition-colors">
                    Comparação
                  </a>
                </li>
                <li>
                  <a href="#examples" className="hover:text-white transition-colors">
                    Exemplos
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Conteúdo</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#linear" className="hover:text-white transition-colors">
                    Modelo Linear
                  </a>
                </li>
                <li>
                  <a href="#circular" className="hover:text-white transition-colors">
                    Modelo Circular
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-white transition-colors">
                    Diferenças
                  </a>
                </li>
                <li>
                  <a href="#examples" className="hover:text-white transition-colors">
                    Empresas de Mauá
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ação</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="https://forms.google.com/seu-formulario-aqui"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Fazer o Quiz
                  </a>
                </li>
                <li>
                  <a href="#linear" className="hover:text-white transition-colors">
                    Começar a Aprender
                  </a>
                </li>
                <li>
                  <a href="#examples" className="hover:text-white transition-colors">
                    Ver Exemplos
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-white transition-colors">
                    Comparar Modelos
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Feicon. Todos os direitos reservados. Construído para fins educacionais.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
