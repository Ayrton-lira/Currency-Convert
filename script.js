// Obtendo elementos do HTML
const form = document.querySelector('form')
const footer = document.querySelector('footer')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const description = document.getElementById('description')
const result = document.getElementById('result')
// Valores das cotações
const USD = 4.87
const EUR = 5.32
const GBP = 6.08

// Removendo valores não numericos
amount.addEventListener('input', () => {
  const stringRegex = /\D+/g
  amount.value = amount.value.replace(stringRegex, '')
})

form.addEventListener('submit', event => {
  event.preventDefault()

  switch (currency.value) {
    case 'USD':
      convertCurrency(amount.value, USD, 'US$')
      break
    case 'EUR':
      convertCurrency(amount.value, EUR, '€')
      break
    case 'GBP':
      convertCurrency(amount.value, GBP, '£')
      break
  }
})

function convertCurrency(amount, priceCurrency, symbol) {
  try {
    let amoutConveted = priceCurrency * amount
    footer.classList.add('show-result')
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(priceCurrency)}`
    result.textContent = `${formatCurrencyBRL(amoutConveted)} Reais`
    result.textContent = result.textContent.replace('R$', ' ')
    //console.log(amount, priceCurrency, symbol)
  } catch (error) {
    footer.classList.remove('show-result')
    alert('Não funcionou')
  }
}

function formatCurrencyBRL(value) {
  return Number(value).toLocaleString('pt-br', {
    style: 'currency',
    currency: 'BRL'
  })
}
