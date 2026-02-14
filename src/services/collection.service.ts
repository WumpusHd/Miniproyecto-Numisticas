
import { Injectable, signal } from '@angular/core';
import { CollectionItem } from '../models/collection-item.model';

@Injectable({
  providedIn: 'root',
})
export class CollectionService {
  private collection = signal<CollectionItem[]>([
    {
      id: '1',
      denomination: 'Morgan Silver Dollar',
      description: 'A classic American silver dollar, known for its beautiful design and historical significance. Minted from 1878 to 1904, and again in 1921.',
      year: 1885,
      country: 'USA',
      type: 'coin',
      imageUrl: 'https://www.usmint.gov/wordpress/wp-content/uploads/2021/08/21XF-morgan-dollar-obverse-768x768.jpg',
      isForExchange: true,
    },
    {
      id: '2',
      denomination: 'Roman Denarius',
      description: 'An ancient Roman silver coin featuring Emperor Trajan. A tangible piece of history from the height of the Roman Empire.',
      year: 110,
      country: 'Roman Empire',
      type: 'coin',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Denier_de_Trajan_-_Monnaie_romaine_-_2.jpg',
      isForExchange: false,
    },
    {
      id: '3',
      denomination: '100 Trillion Dollar Bill',
      description: 'From Zimbabwe, this banknote is a famous example of hyperinflation. A collector\'s item known for its staggering denomination.',
      year: 2008,
      country: 'Zimbabwe',
      type: 'bill',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Zimbabwe_%24100_trillion_2009_Obverse.jpg/1024px-Zimbabwe_%24100_trillion_2009_Obverse.jpg',
      isForExchange: true,
    },
    {
      id: '4',
      denomination: 'Japanese 1000 Yen',
      description: 'A modern Japanese banknote featuring bacteriologist Hideyo Noguchi. Known for its intricate design and advanced security features.',
      year: 2004,
      country: 'Japan',
      type: 'bill',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/86/1000_yen_banknote_2004_obverse.jpg',
      isForExchange: true,
    },
     {
      id: '5',
      denomination: 'Canadian Maple Leaf',
      description: 'A gold bullion coin issued annually by the Government of Canada. It is produced by the Royal Canadian Mint.',
      year: 1979,
      country: 'Canada',
      type: 'coin',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/en/c/c2/2014-Canadian-Gold-Maple-Leaf-Obverse.png',
      isForExchange: false,
    },
    {
      id: '6',
      denomination: 'Swiss 10 Franc Note',
      description: 'Part of the ninth series of Swiss banknotes, this note is known for its vertical orientation and focus on Switzerland\'s organizational talent.',
      year: 2017,
      country: 'Switzerland',
      type: 'bill',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/CHF_10_9_front.jpg/1024px-CHF_10_9_front.jpg',
      isForExchange: true,
    }
  ]);

  collection$ = this.collection.asReadonly();

  addItem(item: Omit<CollectionItem, 'id'>) {
    const newItem: CollectionItem = {
      ...item,
      id: Date.now().toString(),
    };
    this.collection.update(items => [...items, newItem]);
  }

  updateItem(updatedItem: CollectionItem) {
    this.collection.update(items =>
      items.map(item => (item.id === updatedItem.id ? updatedItem : item))
    );
  }

  deleteItem(itemId: string) {
    this.collection.update(items => items.filter(item => item.id !== itemId));
  }
}
