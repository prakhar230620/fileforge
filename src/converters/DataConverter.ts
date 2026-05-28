import { JsonToXmlConverter } from './engines/JsonToXmlConverter';
import { JsonToYamlConverter } from './engines/JsonToYamlConverter';
import { JsonToYmlConverter } from './engines/JsonToYmlConverter';
import { JsonToTomlConverter } from './engines/JsonToTomlConverter';
import { JsonToCsvConverter } from './engines/JsonToCsvConverter';
import { TomlToJsonConverter } from './engines/TomlToJsonConverter';
import { TomlToYamlConverter } from './engines/TomlToYamlConverter';
import { TomlToXmlConverter } from './engines/TomlToXmlConverter';
import { XmlToJsonConverter } from './engines/XmlToJsonConverter';
import { XmlToYamlConverter } from './engines/XmlToYamlConverter';
import { XmlToYmlConverter } from './engines/XmlToYmlConverter';
import { XmlToTomlConverter } from './engines/XmlToTomlConverter';
import { XmlToCsvConverter } from './engines/XmlToCsvConverter';
import { YamlToJsonConverter } from './engines/YamlToJsonConverter';
import { YamlToXmlConverter } from './engines/YamlToXmlConverter';
import { YamlToTomlConverter } from './engines/YamlToTomlConverter';
import { YamlToYmlConverter } from './engines/YamlToYmlConverter';
import { YmlToJsonConverter } from './engines/YmlToJsonConverter';
import { YmlToXmlConverter } from './engines/YmlToXmlConverter';
import { YmlToTomlConverter } from './engines/YmlToTomlConverter';
import { YmlToYamlConverter } from './engines/YmlToYamlConverter';

export class DataConverter {
  async convert(
    inputPath: string,
    outputPath: string,
    fromFormat: string,
    toFormat: string,
    quality = 90
  ): Promise<void> {
    const from = fromFormat.toLowerCase();
    const to   = toFormat.toLowerCase();

    if (from === 'json') {
      if (to === 'xml') { const c = new JsonToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new JsonToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yml') { const c = new JsonToYmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'toml') { const c = new JsonToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'csv') { const c = new JsonToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'toml') {
      if (to === 'json') { const c = new TomlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new TomlToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new TomlToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'xml') {
      if (to === 'json') { const c = new XmlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new XmlToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yml') { const c = new XmlToYmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'toml') { const c = new XmlToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'csv') { const c = new XmlToCsvConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'yaml') {
      if (to === 'json') { const c = new YamlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new YamlToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'toml') { const c = new YamlToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yml') { const c = new YamlToYmlConverter(); return c.convert(inputPath, outputPath, quality); }
    }

    if (from === 'yml') {
      if (to === 'json') { const c = new YmlToJsonConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'xml') { const c = new YmlToXmlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'toml') { const c = new YmlToTomlConverter(); return c.convert(inputPath, outputPath, quality); }
      if (to === 'yaml') { const c = new YmlToYamlConverter(); return c.convert(inputPath, outputPath, quality); }
    }


    throw new Error(`Unsupported data conversion: ${fromFormat} to ${toFormat}`);
  }
}
