'use client';
import { useState } from 'react';
import { X, Upload, FileJson, FileType, Check, AlertCircle, Database } from 'lucide-react';
import { useApp } from '../../lib/context/AppContext';

interface Props {
    onClose: () => void;
}

export default function IngestionModal({ onClose }: Props) {
    const { t, ingestKnowledge } = useApp();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<any[]>([]);
    const [type, setType] = useState<'article' | 'lesson'>('article');
    const [status, setStatus] = useState<'idle' | 'parsing' | 'ready' | 'success' | 'error'>('idle');
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;

        setFile(selected);
        setStatus('parsing');

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const text = event.target?.result as string;
                let data: any[] = [];

                if (selected.name.endsWith('.json')) {
                    data = JSON.parse(text);
                } else if (selected.name.endsWith('.csv')) {
                    // Simple CSV parser for demo
                    const lines = text.split('\n');
                    const headers = lines[0].split(',').map(h => h.trim());
                    data = lines.slice(1).filter(l => l.trim()).map(line => {
                        const values = line.split(',').map(v => v.trim());
                        return headers.reduce((obj, header, i) => {
                            obj[header] = values[i];
                            return obj;
                        }, {} as any);
                    });
                } else {
                    throw new Error('Unsupported file format. Please use .json or .csv');
                }

                setPreview(data.slice(0, 3));
                setStatus('ready');
                setError(null);
            } catch (err: any) {
                setError(err.message || 'Failed to parse file');
                setStatus('error');
            }
        };
        reader.readAsText(selected);
    };

    const handleIngest = () => {
        if (!file || preview.length === 0) return;

        // In a real app, we'd parse the full file here properly
        // For the simulation, we'll use the preview or a mock expanded set
        const fullData = [...preview];
        // Add some mock items to simulate a bulk load if it's too small
        if (fullData.length < 5) {
            for (let i = 0; i < 10; i++) {
                fullData.push({ ...fullData[0], title: `${fullData[0].title} (Copy ${i + 1})` });
            }
        }

        ingestKnowledge(fullData, type);
        setStatus('success');
        setTimeout(() => onClose(), 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-amber-100 animate-in fade-in zoom-in duration-300">
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-6 bg-gradient-to-r from-amber-700 to-amber-900 text-white">
                    <div className="flex items-center gap-3">
                        <Database className="w-6 h-6 text-amber-300" />
                        <div>
                            <h2 className="text-xl font-bold font-serif">{t('bulkIngestion')}</h2>
                            <p className="text-xs text-amber-200/80">Import external knowledge sets into the repository</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8">
                    {status === 'success' ? (
                        <div className="text-center py-12 flex flex-col items-center">
                            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                                <Check className="w-10 h-10 text-emerald-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-emerald-700 mb-2">{t('ingestSuccess')}</h3>
                            <p className="text-amber-700/70">The repository is being updated with the new knowledge entries.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Type Selection */}
                            <div className="flex gap-4 p-1 bg-amber-50 rounded-2xl border border-amber-100">
                                <button
                                    onClick={() => setType('article')}
                                    className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${type === 'article' ? 'bg-white text-amber-900 shadow-sm border border-amber-200' : 'text-amber-600 hover:text-amber-800'}`}
                                >
                                    Knowledge Articles
                                </button>
                                <button
                                    onClick={() => setType('lesson')}
                                    className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${type === 'lesson' ? 'bg-white text-amber-900 shadow-sm border border-amber-200' : 'text-amber-600 hover:text-amber-800'}`}
                                >
                                    Lessons Learned
                                </button>
                            </div>

                            {/* Upload Area */}
                            <div
                                className={`relative border-2 border-dashed rounded-3xl p-10 text-center transition-all ${file ? 'border-amber-400 bg-amber-50/30' : 'border-amber-200 hover:border-amber-400 hover:bg-amber-50/20'
                                    }`}
                            >
                                <input
                                    type="file"
                                    accept=".json,.csv"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center">
                                        {file ? (
                                            file.name.endsWith('.json') ? <FileJson className="w-8 h-8 text-amber-600" /> : <FileType className="w-8 h-8 text-amber-600" />
                                        ) : (
                                            <Upload className="w-8 h-8 text-amber-400" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-bold text-amber-900">{file ? file.name : t('uploadFile')}</p>
                                        <p className="text-xs text-amber-600/60 mt-1">{t('filePlaceholder')}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Error Display */}
                            {error && (
                                <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-sm">
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    {error}
                                </div>
                            )}

                            {/* Preview Table */}
                            {status === 'ready' && preview.length > 0 && (
                                <div className="space-y-3">
                                    <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider px-1">Structure Preview</h4>
                                    <div className="bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-sm">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-[11px]">
                                                <thead className="bg-amber-50/50 border-b border-amber-100">
                                                    <tr>
                                                        {Object.keys(preview[0]).map(key => (
                                                            <th key={key} className="text-left px-4 py-2 text-amber-800">{key}</th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-amber-50">
                                                    {preview.map((row, i) => (
                                                        <tr key={i}>
                                                            {Object.values(row).map((val: any, j) => (
                                                                <td key={j} className="px-4 py-2 text-amber-700/80 truncate max-w-[120px]">{String(val)}</td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex gap-4 pt-2">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-4 border border-amber-200 px-6 rounded-2xl text-sm font-bold text-amber-700 hover:bg-amber-50 transition-all font-serif"
                                >
                                    {t('cancel')}
                                </button>
                                <button
                                    disabled={status !== 'ready'}
                                    onClick={handleIngest}
                                    className="flex-1 py-4 bg-gradient-to-r from-amber-600 to-amber-700 px-6 rounded-2xl text-sm font-bold text-white shadow-lg shadow-amber-900/20 hover:from-amber-700 hover:to-amber-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-serif"
                                >
                                    {t('startIngest')}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
