export const contacts = {
  phone: '+7 000 000 00 00',
  telegram: '',
  vkChatUrl: '',
  maxChatUrl: '',
  twoGisUrl: '',
  additional: [] as { name: string; url: string }[],
}

function httpsLink(url: string) {
  const trimmed = url.trim()
  return /^https:\/\//i.test(trimmed) ? trimmed : ''
}

type ContactLink = { name: string; url: string; notice?: string }

export function contactLinks(): ContactLink[] {
  const digits = contacts.phone.replace(/\D/g, '')
  const username = contacts.telegram.trim().replace(/^@/, '')
  return [
    { name: 'WhatsApp', url: digits && digits !== '70000000000' ? 'https://wa.me/' + digits : '' },
    { name: 'Telegram', url: username ? 'https://t.me/' + username : '' },
    { name: 'ВКонтакте', url: httpsLink(contacts.vkChatUrl) },
    { name: 'MAX', url: httpsLink(contacts.maxChatUrl) },
    { name: '2ГИС', url: httpsLink(contacts.twoGisUrl), notice: 'Карточка в 2ГИС появится после добавления адреса' },
    ...contacts.additional.filter(link => link.name.trim() && /^https:\/\//i.test(link.url)),
  ]
}
