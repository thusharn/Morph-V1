import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');

class JsonModel {
    constructor(name, schema) {
        this.name = name;
        this.filePath = path.join(DATA_DIR, `${name.toLowerCase()}.json`);
        this.data = [];
        this.load();
    }

    load() {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        if (fs.existsSync(this.filePath)) {
            const fileContent = fs.readFileSync(this.filePath, 'utf-8');
            try {
                this.data = JSON.parse(fileContent);
            } catch (e) {
                console.error(`Error parsing ${this.filePath}, initializing empty`);
                this.data = [];
            }
        } else {
            this.data = [];
            this.saveFile();
        }
    }

    saveFile() {
        fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
    }

    // Mongoose-like Methods
    async find(query = {}) {
        this.load(); // Reload to get latest
        let results = this.data.filter(item => this.matches(item, query));
        return {
            sort: (sortOpts) => {
                // Basic sort support
                const key = Object.keys(sortOpts)[0];
                const dir = sortOpts[key];
                results.sort((a, b) => {
                    if (a[key] < b[key]) return dir === 1 ? -1 : 1;
                    if (a[key] > b[key]) return dir === 1 ? 1 : -1;
                    return 0;
                });
                return {
                    limit: (n) => results.slice(0, n)
                };
            }
        };
    }

    // Helper to handle simple find without chaining
    async findSimple(query = {}) {
        this.load();
        return this.data.filter(item => this.matches(item, query));
    }

    async findOne(query = {}) {
        this.load();
        return this.data.find(item => this.matches(item, query)) || null;
    }

    async findById(id) {
        this.load();
        return this.data.find(item => item._id === id) || null;
    }

    async findByIdAndUpdate(id, update, options) {
        this.load();
        const idx = this.data.findIndex(item => item._id === id);
        if (idx === -1) return null;

        // Handle $inc
        if (update.$inc) {
            for (const key in update.$inc) {
                // Handle dot notation (e.g., 'stats.xp')
                const parts = key.split('.');
                let target = this.data[idx];
                for (let i = 0; i < parts.length - 1; i++) {
                    target = target[parts[i]];
                }
                target[parts[parts.length - 1]] = (target[parts[parts.length - 1]] || 0) + update.$inc[key];
            }
        }

        // Handle simple set
        // ... (simplified for now)

        this.saveFile();
        return this.data[idx];
    }

    // Create/Save
    create(doc) {
        const newDoc = { ...doc, _id: Date.now().toString(), createdAt: new Date() };
        this.data.push(newDoc);
        this.saveFile();
        return newDoc;
    }

    matches(item, query) {
        for (const key in query) {
            if (query[key] && query[key].$regex) {
                const regex = new RegExp(query[key].$regex, query[key].$options);
                if (!regex.test(item[key])) return false;
            } else if (query[key] && query[key].$gte) {
                if (new Date(item[key]) < query[key].$gte) return false;
            } else if (item[key] !== query[key]) {
                return false;
            }
        }
        return true;
    }
}

// Wrapper to mimic Mongoose Model instance
class JsonDocument {
    constructor(model, data) {
        this.model = model;
        Object.assign(this, data);
    }

    async save() {
        if (this._id) {
            // Update
            const idx = this.model.data.findIndex(item => item._id === this._id);
            if (idx !== -1) {
                this.model.data[idx] = this;
                this.model.saveFile();
            }
        } else {
            // Create
            const saved = this.model.create(this);
            Object.assign(this, saved);
        }
        return this;
    }
}

export default JsonModel;
export { JsonDocument };
